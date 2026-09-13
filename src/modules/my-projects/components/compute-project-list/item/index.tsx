import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
    Card,
    Chip,
    ListItem as MuiListItem,
    ListItemButton,
    Stack,
    Typography,
} from "@mui/material";

import useOverviewData from "../../../hooks/useOverviewData.ts";
import type { ComputeProjectOverviewItem } from "../../../types/project.ts";
import { OverviewData } from "../../../types/overviewData.ts";
import StateChip from "../../StateChip.tsx";
import JobsOverview from "./JobsOverview.tsx";
import PrioritiesOverview from "./PrioritiesOverview.tsx";

export default function ListItem({
    project,
}: {
    project: ComputeProjectOverviewItem;
}): React.ReactElement {
    const overviewData = useOverviewData();
    const {
        project_oid: projectOid,
        compute_project_id: computeProjectId,
        states,
        title,
    } = project;

    const detailUrl = `/my-projects/${projectOid}/${encodeURIComponent(
        computeProjectId
    )}`;

    return (
        <Card variant="outlined">
            <MuiListItem disablePadding>
                <ListItemButton
                    component={RouterLink}
                    to={detailUrl}
                    sx={{
                        alignItems: "stretch",
                        display: "flex",
                        minHeight: { xs: "auto", md: 260 },
                    }}
                >
                    <Stack spacing={1.5} sx={{ width: "100%", minWidth: 0 }}>
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={{ xs: 1, sm: 2 }}
                        >
                            <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
                                <Typography
                                    variant="h6"
                                    component="h2"
                                    noWrap
                                    sx={{
                                        fontFamily: "monospace",
                                        fontWeight: 600,
                                    }}
                                >
                                    {computeProjectId}
                                </Typography>
                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                    sx={{
                                        display: "-webkit-box",
                                        overflow: "hidden",
                                        WebkitBoxOrient: "vertical",
                                        WebkitLineClamp: { xs: 2, sm: 1 },
                                    }}
                                >
                                    {title ?? "Untitled Project"}
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                sx={{
                                    gap: 0.5,
                                    overflowX: "auto",
                                    whiteSpace: "nowrap",
                                    "& .MuiChip-root": {
                                        flex: "0 0 auto",
                                    },
                                }}
                            >
                                {states.length === 0 ? (
                                    <Chip
                                        label="No state"
                                        size="small"
                                        variant="outlined"
                                    />
                                ) : (
                                    states.map((state) => (
                                        <StateChip key={state} state={state} />
                                    ))
                                )}
                            </Stack>
                        </Stack>

                        {overviewData === OverviewData.JOBS ? (
                            <JobsOverview
                                recentJobs={project.recent_jobs}
                                pendingRunningJobs={
                                    project.pending_running_jobs
                                }
                            />
                        ) : (
                            <PrioritiesOverview project={project} />
                        )}
                    </Stack>
                </ListItemButton>
            </MuiListItem>
        </Card>
    );
}
