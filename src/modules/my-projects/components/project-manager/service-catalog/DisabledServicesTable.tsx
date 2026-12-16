import React from "react";
import { Alert, Button, Stack, Typography } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

import useServiceCatalogAvailableItemsQuery from "../../../hooks/useServiceCatalogAvailableItemsQuery.ts";
import useServiceCatalogItemsQuery from "../../../hooks/useServiceCatalogItemsQuery.ts";
import type { ServiceCatalogItem } from "../../../types/serviceCatalog.ts";
import {
    hasEmptyEnabledFor,
    hasServiceCatalogAction,
    serviceCanBeEnabledByPiPc,
} from "../../../utils/serviceCatalog.ts";
import DataGridShell from "../user-management/DataGridShell.tsx";

export default function DisabledServicesTable({
    projectOid,
    onEnable,
}: {
    projectOid: string;
    onEnable: (service: ServiceCatalogItem) => void;
}): React.ReactElement {
    const {
        data: services = [],
        isPending: servicesIsPending,
        isError: servicesIsError,
    } = useServiceCatalogItemsQuery();
    const {
        data: availableItems = [],
        isPending: availableIsPending,
        isError: availableIsError,
    } = useServiceCatalogAvailableItemsQuery(projectOid);

    const disabledServices = React.useMemo(() => {
        const emptyAvailableServiceIds = new Set(
            availableItems
                .filter(hasEmptyEnabledFor)
                .map((item) => item.service_catalog_item_oid)
        );

        return services.filter(
            (service) =>
                service._id &&
                emptyAvailableServiceIds.has(service._id) &&
                hasServiceCatalogAction(service, "ENABLE")
        );
    }, [availableItems, services]);

    const columns = React.useMemo<GridColDef<ServiceCatalogItem>[]>(
        () => [
            {
                field: "name",
                headerName: "Service name",
                minWidth: 220,
                flex: 1,
            },
            {
                field: "description",
                headerName: "Service description",
                minWidth: 320,
                flex: 1.5,
            },
            {
                field: "actions",
                headerName: "Action",
                minWidth: 160,
                sortable: false,
                filterable: false,
                disableColumnMenu: true,
                renderCell: (params) => {
                    const canEnableDirectly = serviceCanBeEnabledByPiPc(
                        params.row
                    );

                    return (
                        <Button
                            size="small"
                            variant="contained"
                            onClick={() => onEnable(params.row)}
                            disabled={
                                !hasServiceCatalogAction(params.row, "ENABLE")
                            }
                        >
                            {canEnableDirectly ? "Enable" : "Request"}
                        </Button>
                    );
                },
            },
        ],
        [onEnable]
    );
    const loading = servicesIsPending || availableIsPending;
    const hasError = servicesIsError || availableIsError;

    return (
        <Stack spacing={1}>
            <Typography variant="h6" component="h2">
                Disabled services
            </Typography>
            {hasError ? (
                <Alert severity="error">
                    There was an error loading disabled services.
                </Alert>
            ) : null}
            <DataGridShell>
                <DataGrid
                    autoHeight
                    rows={disabledServices}
                    columns={columns}
                    getRowId={(row) => row._id ?? row.name}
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
