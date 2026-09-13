import React from "react";
import { Box, Stack, Typography } from "@mui/material";

import type { ComputeProjectOverviewItem } from "../../../types/project.ts";
import RecentJobsChart from "./RecentJobsChart.tsx";

export default function JobsOverview({
    recentJobs = [],
    pendingRunningJobs = 0,
}: {
    recentJobs?: ComputeProjectOverviewItem["recent_jobs"];
    pendingRunningJobs?: ComputeProjectOverviewItem["pending_running_jobs"];
}): React.ReactElement {
    const jobs = recentJobs ?? [];

    return (
        <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1.5, sm: 4, md: 10 }}
        >
            <Box sx={{ height: 160, flex: 1, minWidth: 0 }}>
                <RecentJobsChart jobs={jobs} />
            </Box>

            <Stack
                sx={{
                    textAlign: { xs: "left", sm: "right" },
                    justifyContent: "flex-end",
                    alignItems: {
                        xs: "flex-start",
                        sm: "flex-end",
                    },
                }}
            >
                <Typography
                    variant="h3"
                    sx={{
                        fontFamily: "monospace",
                        fontSize: { xs: "2.25rem", md: "3rem" },
                    }}
                >
                    {pendingRunningJobs.toLocaleString()}
                </Typography>

                <Typography
                    variant="caption"
                    noWrap
                    sx={{
                        color: "text.secondary",
                    }}
                >
                    PENDING & RUNNING JOBS
                </Typography>
            </Stack>
        </Stack>
    );
}
