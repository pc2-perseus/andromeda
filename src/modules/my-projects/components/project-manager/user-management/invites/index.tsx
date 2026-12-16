import React from "react";
import { Alert, Button, Stack, Tooltip, Typography } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

import useInviteUserMutation from "../../../../hooks/useInviteUserMutation.ts";
import useInvitesQuery from "../../../../hooks/useInvitesQuery.ts";
import type { UserInvite } from "../../../../../../types/perseus/UserInvite.ts";
import DataGridShell from "../DataGridShell.tsx";
import InviteDialog from "./InviteDialog.tsx";
import type { MyProject } from "../../../../types/project.ts";
import { readOnlyMessage } from "../readOnlyMessage.ts";

function formatDate(value: Date): string {
    return new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(value);
}

export default function InvitesTable({
    project,
    readOnly,
}: {
    project: MyProject;
    readOnly: boolean;
}): React.ReactElement {
    const {
        data: invites = [],
        isError,
        isPending,
    } = useInvitesQuery(project._id as string);
    const { isPending: inviteIsPending, mutateAsync: invite } =
        useInviteUserMutation(project._id as string);
    const [inviteDialogOpen, setInviteDialogOpen] = React.useState(false);

    const inviteUser = React.useCallback(
        async (email: string, computeProjectId: string): Promise<void> => {
            if (readOnly) return;
            await invite({ computeProjectId, email });
        },
        [invite, readOnly]
    );

    const columns = React.useMemo<GridColDef<UserInvite>[]>(
        () => [
            {
                field: "email",
                headerName: "Email",
                minWidth: 260,
                flex: 1,
            },
            {
                field: "compute_project",
                headerName: "Compute project",
                minWidth: 220,
                flex: 0.8,
            },
            {
                field: "created",
                headerName: "Created",
                minWidth: 220,
                flex: 0.8,
                renderCell: (params) => formatDate(params.row.created),
            },
        ],
        []
    );

    return (
        <Stack spacing={1}>
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
                <Typography variant="h6" component="h2">
                    Ongoing invites
                </Typography>
                <Tooltip title={readOnly ? readOnlyMessage : ""}>
                    <span>
                        <Button
                            variant="contained"
                            onClick={() => setInviteDialogOpen(true)}
                            disabled={
                                readOnly ||
                                project.compute_projects.length === 0
                            }
                        >
                            Invite user
                        </Button>
                    </span>
                </Tooltip>
            </Stack>

            {isError ? (
                <Alert severity="error">
                    There was an error loading project invitations.
                </Alert>
            ) : null}

            <DataGridShell>
                <DataGrid
                    autoHeight
                    rows={invites}
                    columns={columns}
                    getRowId={(invite) => invite._id as string}
                    loading={isPending}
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

            <InviteDialog
                open={inviteDialogOpen && !readOnly}
                computeProjects={project.compute_projects}
                loading={inviteIsPending}
                onClose={() => setInviteDialogOpen(false)}
                onInvite={inviteUser}
            />
        </Stack>
    );
}
