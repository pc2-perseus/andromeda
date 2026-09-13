import React from "react";
import { Button, Stack, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

import useDecideServiceCatalogRequestPiPcMutation from "../../../hooks/useDecideServiceCatalogRequestPiPcMutation.ts";
import useServiceCatalogItemsQuery from "../../../hooks/useServiceCatalogItemsQuery.ts";
import useServiceCatalogPiPcRequestsQuery from "../../../hooks/useServiceCatalogPiPcRequestsQuery.ts";
import useUsersQuery from "../../../hooks/useUsersQuery.ts";
import AutoHideSnackbar from "../user-management/AutoHideSnackbar.tsx";
import DataGridShell from "../user-management/DataGridShell.tsx";
import type { ServiceCatalogRequestRow } from "./types.ts";
import { fullName } from "./utils.ts";

function isRequestedState(row: ServiceCatalogRequestRow): boolean {
    return row.current_states?.includes("REQUESTED") ?? false;
}

export default function RequestsTable({
    projectOid,
}: {
    projectOid: string;
}): React.ReactElement {
    const {
        data: services = [],
        isPending: servicesIsPending,
        isError: servicesIsError,
    } = useServiceCatalogItemsQuery();
    const {
        data: requests = [],
        isPending: requestsIsPending,
        isError: requestsIsError,
    } = useServiceCatalogPiPcRequestsQuery(projectOid);
    const {
        data: users = [],
        isPending: usersIsPending,
        isError: usersIsError,
    } = useUsersQuery(projectOid);
    const {
        isError,
        isPending,
        isSuccess,
        mutateAsync: decideRequest,
        variables,
    } = useDecideServiceCatalogRequestPiPcMutation(projectOid);

    const servicesById = React.useMemo(
        () =>
            new Map(
                services
                    .filter((service) => service._id)
                    .map((service) => [service._id as string, service])
            ),
        [services]
    );
    const usersById = React.useMemo(
        () => new Map(users.map((user) => [user.person_id, user])),
        [users]
    );
    const rows = React.useMemo<ServiceCatalogRequestRow[]>(
        () =>
            requests.map((request) => {
                const service = servicesById.get(
                    request.service_catalog_item_oid
                );
                const user = request.person_oid
                    ? usersById.get(request.person_oid)
                    : null;

                return {
                    ...request,
                    service_name:
                        service?.name ?? request.service_catalog_item_oid,
                    requested_for_name: user
                        ? fullName(user)
                        : request.person_oid
                          ? request.person_oid
                          : "All users",
                };
            }),
        [requests, servicesById, usersById]
    );
    const loading = servicesIsPending || requestsIsPending || usersIsPending;
    const hasLoadError = servicesIsError || requestsIsError || usersIsError;

    const columns = React.useMemo<GridColDef<ServiceCatalogRequestRow>[]>(
        () => [
            {
                field: "service_name",
                headerName: "Service name",
                minWidth: 220,
                flex: 1,
            },
            {
                field: "compute_project_id",
                headerName: "Compute project",
                minWidth: 180,
                flex: 0.8,
            },
            {
                field: "requested_for_name",
                headerName: "Requested for",
                minWidth: 220,
                flex: 1,
            },
            {
                field: "actions",
                headerName: "Actions",
                minWidth: 260,
                flex: 1,
                sortable: false,
                filterable: false,
                disableColumnMenu: true,
                renderCell: (params) => {
                    if (!isRequestedState(params.row)) {
                        return (
                            <Typography color="text.secondary" variant="body2">
                                Waiting for other approvals
                            </Typography>
                        );
                    }

                    return (
                        <Stack direction="row" spacing={1}>
                            <Button
                                size="small"
                                variant="contained"
                                startIcon={<CheckIcon />}
                                disabled={isPending || !params.row._id}
                                onClick={() => {
                                    if (!params.row._id) return;
                                    void decideRequest({
                                        service_catalog_request_oid:
                                            params.row._id,
                                        decision: true,
                                    }).catch(() => undefined);
                                }}
                            >
                                Approve
                            </Button>
                            <Button
                                size="small"
                                color="error"
                                variant="outlined"
                                startIcon={<CloseIcon />}
                                disabled={isPending || !params.row._id}
                                onClick={() => {
                                    if (!params.row._id) return;
                                    void decideRequest({
                                        service_catalog_request_oid:
                                            params.row._id,
                                        decision: false,
                                    }).catch(() => undefined);
                                }}
                            >
                                Reject
                            </Button>
                        </Stack>
                    );
                },
            },
        ],
        [decideRequest, isPending]
    );

    return (
        <Stack spacing={1}>
            {isSuccess ? (
                <AutoHideSnackbar severity="success">
                    Request was {variables?.decision ? "approved" : "rejected"}.
                </AutoHideSnackbar>
            ) : null}
            {isError ? (
                <AutoHideSnackbar severity="error">
                    The request decision could not be saved.
                </AutoHideSnackbar>
            ) : null}
            {hasLoadError ? (
                <AutoHideSnackbar severity="error">
                    There was an error loading service catalog requests.
                </AutoHideSnackbar>
            ) : null}
            <Typography variant="h6" component="h2">
                Requests
            </Typography>
            <DataGridShell>
                <DataGrid
                    autoHeight
                    rows={rows}
                    columns={columns}
                    getRowId={(row) =>
                        row._id ??
                        `${row.service_catalog_item_oid}-${row.compute_project_id}-${row.person_oid ?? "all"}`
                    }
                    loading={loading}
                    pageSizeOptions={[10, 25, 50]}
                    initialState={{
                        pagination: {
                            paginationModel: { pageSize: 10 },
                        },
                    }}
                    disableRowSelectionOnClick
                    disableColumnResize
                    hideFooterSelectedRowCount
                    slotProps={{
                        loadingOverlay: {
                            variant: "skeleton",
                            noRowsVariant: "skeleton",
                        },
                    }}
                />
            </DataGridShell>
        </Stack>
    );
}
