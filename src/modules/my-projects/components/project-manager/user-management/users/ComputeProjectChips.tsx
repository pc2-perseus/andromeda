import React from "react";
import { Chip, Stack, Tooltip, Typography } from "@mui/material";

import useAddUserMutation from "../../../../hooks/useAddUserMutation.ts";
import useRemoveUserMutation from "../../../../hooks/useRemoveUserMutation.ts";
import type {
    MyProject,
    ProjectManagementUser,
} from "../../../../types/project.ts";

export default function ComputeProjectChips({
    user,
    project,
}: {
    user: ProjectManagementUser;
    project: MyProject;
}): React.ReactElement {
    const projectOid = project._id as string;
    const { isPending: addUserIsPending, mutate: addUser } =
        useAddUserMutation(projectOid);
    const { isPending: removeUserIsPending, mutate: removeUser } =
        useRemoveUserMutation(projectOid);
    const mutationPending = addUserIsPending || removeUserIsPending;

    if (project.compute_projects.length === 0) {
        return <Typography variant="body2">-</Typography>;
    }

    return (
        <>
            <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap" }}>
                {project.compute_projects.map((computeProject) => {
                    const computeProjectId = computeProject.compute_project_id;
                    const isMember =
                        user.compute_project_ids.includes(computeProjectId);

                    return (
                        <Tooltip
                            key={computeProjectId}
                            title={
                                isMember
                                    ? `Remove user from ${computeProjectId}`
                                    : `Add user to ${computeProjectId}`
                            }
                        >
                            <span>
                                <Chip
                                    label={computeProjectId}
                                    size="small"
                                    color={isMember ? "primary" : "default"}
                                    variant={isMember ? "filled" : "outlined"}
                                    clickable={!mutationPending}
                                    disabled={mutationPending}
                                    sx={
                                        isMember
                                            ? {
                                                  "&:hover": {
                                                      bgcolor: "error.light",
                                                      color: "error.contrastText",
                                                  },
                                              }
                                            : undefined
                                    }
                                    onClick={() => {
                                        if (isMember) {
                                            removeUser({
                                                computeProjectId,
                                                personId: user.person_id,
                                            });
                                        } else {
                                            addUser({
                                                computeProjectId,
                                                personId: user.person_id,
                                            });
                                        }
                                    }}
                                />
                            </span>
                        </Tooltip>
                    );
                })}
            </Stack>
        </>
    );
}
