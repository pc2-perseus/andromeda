import React from "react";
import { Chip, Stack, Tooltip, Typography } from "@mui/material";
import { readOnlyMessage } from "../readOnlyMessage.ts";

import useAddUserMutation from "../../../../hooks/useAddUserMutation.ts";
import useRemoveUserMutation from "../../../../hooks/useRemoveUserMutation.ts";
import type {
    MyProject,
    ProjectManagementUser,
} from "../../../../types/project.ts";

export default function ComputeProjectChips({
    user,
    project,
    readOnly,
}: {
    user: ProjectManagementUser;
    project: MyProject;
    readOnly: boolean;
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
                                readOnly
                                    ? readOnlyMessage
                                    : isMember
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
                                    clickable={!readOnly && !mutationPending}
                                    disabled={readOnly || mutationPending}
                                    sx={
                                        isMember && !readOnly
                                            ? {
                                                  "&:hover": {
                                                      bgcolor: "error.light",
                                                      color: "error.contrastText",
                                                  },
                                              }
                                            : undefined
                                    }
                                    onClick={() => {
                                        if (readOnly) return;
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
