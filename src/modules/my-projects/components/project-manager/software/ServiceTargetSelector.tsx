import React from "react";
import {
    Box,
    Checkbox,
    FormControl,
    FormControlLabel,
    FormGroup,
    FormLabel,
    Radio,
    RadioGroup,
    Stack,
} from "@mui/material";

import type {
    MyProject,
    ProjectManagementUser,
} from "../../../types/project.ts";
import type { EnableTargetMode, ServiceTargetBlockReasons } from "./types.ts";
import { fullName } from "./utils.ts";

export default function ServiceTargetSelector({
    project,
    users,
    selectedComputeProjectIds,
    targetModes,
    selectedUsersByComputeProject,
    targetBlockReasons,
    onToggleComputeProject,
    onTargetModeChange,
    onToggleUser,
}: {
    project: MyProject;
    users: ProjectManagementUser[];
    selectedComputeProjectIds: string[];
    targetModes: Record<string, EnableTargetMode>;
    selectedUsersByComputeProject: Record<string, string[]>;
    targetBlockReasons: ServiceTargetBlockReasons;
    onToggleComputeProject: (computeProjectId: string) => void;
    onTargetModeChange: (
        computeProjectId: string,
        mode: EnableTargetMode
    ) => void;
    onToggleUser: (computeProjectId: string, personOid: string) => void;
}): React.ReactElement {
    return (
        <Stack spacing={1.5}>
            <FormLabel>Compute projects</FormLabel>
            {project.compute_projects.map((computeProject) => {
                const computeProjectId = computeProject.compute_project_id;
                const selected =
                    selectedComputeProjectIds.includes(computeProjectId);
                const projectUsers = users.filter((user) =>
                    user.compute_project_ids.includes(computeProjectId)
                );
                const targetMode = targetModes[computeProjectId] ?? "all";
                const selectedUserIds =
                    selectedUsersByComputeProject[computeProjectId] ?? [];
                const allUsersBlockReason =
                    targetBlockReasons.allUsersByComputeProject[
                        computeProjectId
                    ];
                const userBlockReasons =
                    targetBlockReasons.usersByComputeProject[
                        computeProjectId
                    ] ?? {};
                const eligibleProjectUsers = projectUsers.filter(
                    (user) => !userBlockReasons[user.person_id]
                );

                return (
                    <Box
                        key={computeProjectId}
                        sx={{
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 1,
                            p: 1.5,
                        }}
                    >
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={selected}
                                    onChange={() =>
                                        onToggleComputeProject(computeProjectId)
                                    }
                                />
                            }
                            label={computeProjectId}
                        />
                        {selected ? (
                            <FormControl sx={{ display: "block", pl: 4 }}>
                                <RadioGroup
                                    value={targetMode}
                                    onChange={(event) =>
                                        onTargetModeChange(
                                            computeProjectId,
                                            event.target
                                                .value as EnableTargetMode
                                        )
                                    }
                                >
                                    <FormControlLabel
                                        value="all"
                                        control={<Radio size="small" />}
                                        disabled={Boolean(allUsersBlockReason)}
                                        label={
                                            allUsersBlockReason
                                                ? `All users (${allUsersBlockReason})`
                                                : "All users"
                                        }
                                    />
                                    <FormControlLabel
                                        value="users"
                                        control={<Radio size="small" />}
                                        disabled={
                                            eligibleProjectUsers.length === 0
                                        }
                                        label="Specific users"
                                    />
                                </RadioGroup>
                                {targetMode === "users" ? (
                                    <FormGroup sx={{ pl: 3 }}>
                                        {projectUsers.map((user) => {
                                            const userBlockReason =
                                                userBlockReasons[
                                                    user.person_id
                                                ];

                                            return (
                                                <FormControlLabel
                                                    key={user.person_id}
                                                    control={
                                                        <Checkbox
                                                            size="small"
                                                            checked={selectedUserIds.includes(
                                                                user.person_id
                                                            )}
                                                            disabled={Boolean(
                                                                userBlockReason
                                                            )}
                                                            onChange={() =>
                                                                onToggleUser(
                                                                    computeProjectId,
                                                                    user.person_id
                                                                )
                                                            }
                                                        />
                                                    }
                                                    label={
                                                        userBlockReason
                                                            ? `${fullName(user)} (${user.email}) - ${userBlockReason}`
                                                            : `${fullName(user)} (${user.email})`
                                                    }
                                                />
                                            );
                                        })}
                                    </FormGroup>
                                ) : null}
                            </FormControl>
                        ) : null}
                    </Box>
                );
            })}
        </Stack>
    );
}
