import dayjs from "dayjs";
import React from "react";
import { Box, Chip, Skeleton, Stack, Typography } from "@mui/material";

import type { Resource } from "../../../../../types/perseus/Resource.ts";
import type { ResourceValue } from "../../../../../types/perseus/ResourceValue.ts";
import useClusterMap from "../../../hooks/useClusterMap.ts";
import useResourceMap from "../../../hooks/useResourceMap.ts";
import useResourcePrioritiesQuery from "../../../hooks/useResourcePrioritiesQuery.ts";
import useResourcePriorityMap from "../../../hooks/useResourcePriorityMap.ts";
import type { ComputeProjectOverviewItem } from "../../../types/project.ts";
import formatNumber from "../../../utils/formatNumber.ts";
import ProjectDates from "./ProjectDates.tsx";

type PriorityResourceItem = {
    key: string;
    clusterId: string;
    clusterName: string;
    resource: Resource;
    resourceValue: ResourceValue;
};

function isCurrentResourceValue(resourceValue: ResourceValue): boolean {
    const today = dayjs();
    const start = dayjs(resourceValue.start);
    const end = dayjs(resourceValue.end);

    return (
        (today.isAfter(start) || today.isSame(start)) &&
        (today.isBefore(end) || today.isSame(end))
    );
}

function formatResourceValue(value: ResourceValue, resource: Resource): string {
    const factor = resource.display_unit_factor || 1;
    const unit = resource.display_unit ? ` ${resource.display_unit}` : "";

    return `${formatNumber(value.value / factor)}${unit}`;
}

export default function PrioritiesOverview({
    project,
}: {
    project: ComputeProjectOverviewItem;
}): React.ReactElement {
    const clusterMap = useClusterMap();
    const resourceMap = useResourceMap();
    const { data: resourcePriorities, isPending } =
        useResourcePrioritiesQuery();
    const priorityMap = useResourcePriorityMap(resourcePriorities ?? []);

    const currentResources = React.useMemo(() => {
        const items: PriorityResourceItem[] = [];

        (project.granted_resources ?? []).forEach((resourceValue) => {
            if (
                resourceValue.compute_project_id !==
                    project.compute_project_id ||
                !isCurrentResourceValue(resourceValue)
            ) {
                return;
            }

            const resource = resourceMap.get(resourceValue.resource_id);
            if (!resource || resource.resource_type !== "cumulative") {
                return;
            }

            const clusterName =
                clusterMap.get(resource.cluster_id)?.name ??
                resource.cluster_id;
            items.push({
                key: `${resourceValue._id}-${resource.id}`,
                clusterId: resource.cluster_id,
                clusterName,
                resource,
                resourceValue,
            });
        });

        return items.sort((left, right) => {
            const clusterDiff = left.clusterName.localeCompare(
                right.clusterName
            );
            if (clusterDiff !== 0) {
                return clusterDiff;
            }

            return left.resource.name.localeCompare(right.resource.name);
        });
    }, [clusterMap, project, resourceMap]);

    const groupedResources = React.useMemo(() => {
        const grouped = new Map<string, PriorityResourceItem[]>();

        currentResources.forEach((item) => {
            const group = grouped.get(item.clusterId) ?? [];
            group.push(item);
            grouped.set(item.clusterId, group);
        });

        return [...grouped.entries()].map(([, resources]) => ({
            clusterName: resources[0].clusterName,
            resources,
        }));
    }, [currentResources]);

    return (
        <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 4, md: 7 }}
            sx={{ alignItems: { xs: "flex-start", sm: "stretch" } }}
        >
            <Box sx={{ flex: 1, minWidth: 0, width: "100%" }}>
                {groupedResources.length === 0 ? (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ py: 1 }}
                    >
                        No cumulative resources available.
                    </Typography>
                ) : (
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={{ xs: 2, md: 5 }}
                        useFlexGap
                        sx={{
                            alignItems: "flex-start",
                            flexWrap: "wrap",
                            width: "100%",
                        }}
                    >
                        {groupedResources.map((cluster) => (
                            <Stack
                                key={cluster.clusterName}
                                spacing={1}
                                sx={{
                                    minWidth: { xs: 0, sm: 260 },
                                    width: { xs: "100%", sm: "auto" },
                                    maxWidth: { md: 380 },
                                }}
                            >
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "text.secondary",
                                        fontWeight: 700,
                                        letterSpacing: 0,
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {cluster.clusterName}
                                </Typography>
                                <Stack
                                    spacing={0}
                                    sx={{
                                        borderTop: 1,
                                        borderColor: "divider",
                                        width: "100%",
                                    }}
                                >
                                    {cluster.resources.map((item) => {
                                        const priority = priorityMap.get(
                                            item.resourceValue.priority
                                        );

                                        return (
                                            <Stack
                                                key={item.key}
                                                sx={{
                                                    display: "grid",
                                                    gridTemplateColumns:
                                                        "minmax(84px, auto) minmax(0, 1fr) auto",
                                                    columnGap: 1.25,
                                                    alignItems: "center",
                                                    borderBottom: 1,
                                                    borderColor: "divider",
                                                    minHeight: 36,
                                                    minWidth: 0,
                                                    py: 0.5,
                                                }}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontFamily: "monospace",
                                                        fontWeight: 600,
                                                        whiteSpace: "nowrap",
                                                    }}
                                                >
                                                    {formatResourceValue(
                                                        item.resourceValue,
                                                        item.resource
                                                    )}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        flex: 1,
                                                        minWidth: 0,
                                                        overflow: "hidden",
                                                        textOverflow:
                                                            "ellipsis",
                                                        whiteSpace: "nowrap",
                                                    }}
                                                >
                                                    {item.resource.name}
                                                </Typography>
                                                <Chip
                                                    size="small"
                                                    label={
                                                        isPending ? (
                                                            <Skeleton
                                                                width={50}
                                                            />
                                                        ) : (
                                                            (priority?.priority_id ??
                                                            "unknown")
                                                        )
                                                    }
                                                    sx={
                                                        priority?.indicator_color
                                                            ? {
                                                                  bgcolor:
                                                                      priority.indicator_color,
                                                                  borderColor:
                                                                      priority.indicator_color,
                                                                  color: "common.white",
                                                                  fontWeight: 600,
                                                              }
                                                            : {
                                                                  fontWeight: 600,
                                                              }
                                                    }
                                                />
                                            </Stack>
                                        );
                                    })}
                                </Stack>
                            </Stack>
                        ))}
                    </Stack>
                )}
            </Box>

            <ProjectDates start={project.start} end={project.end} />
        </Stack>
    );
}
