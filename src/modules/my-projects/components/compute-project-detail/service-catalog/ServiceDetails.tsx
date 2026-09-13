import React from "react";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import useServiceCatalogStatusColor from "../../../hooks/useServiceCatalogStatusColor.ts";
import useServiceCatalogStatusLabel from "../../../hooks/useServiceCatalogStatusLabel.ts";
import type { ServiceTile } from "../../../types/serviceCatalog.ts";
import ServiceActions from "./ServiceActions.tsx";
import ServiceCatalogMedia from "./ServiceCatalogMedia.tsx";
import ServiceTags from "./ServiceTags.tsx";

export default function ServiceDetails({
    tile,
    projectOid,
}: {
    tile: ServiceTile;
    projectOid: string;
}): React.ReactElement {
    const { computeProjectId = "" }: { computeProjectId?: string } =
        useParams();
    const statusColor = useServiceCatalogStatusColor(tile.availableItem.status);
    const statusLabel = useServiceCatalogStatusLabel(tile.availableItem.status);

    return (
        <Box
            sx={{
                bgcolor: "background.paper",
                border: 1,
                borderColor: "primary.light",
                borderRadius: 1,
                p: 2,
            }}
        >
            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                sx={{
                    alignItems: { xs: "stretch", md: "center" },
                    justifyContent: "space-between",
                }}
            >
                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", minWidth: 0 }}
                >
                    <Box
                        sx={{
                            alignItems: "center",
                            bgcolor: "background.paper",
                            borderRadius: 1,
                            color: "primary.main",
                            display: "flex",
                            flexShrink: 0,
                            height: 48,
                            justifyContent: "center",
                            width: 48,
                            "& svg, & .material-symbols-outlined": {
                                fontSize: 32,
                            },
                        }}
                    >
                        <ServiceCatalogMedia service={tile.service} size={32} />
                    </Box>
                    <Stack spacing={0.25} sx={{ minWidth: 0 }}>
                        <Stack
                            direction="row"
                            spacing={0.75}
                            sx={{ alignItems: "center", flexWrap: "wrap" }}
                        >
                            <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
                                {tile.service.name}
                            </Typography>
                            <Chip
                                label={statusLabel}
                                color={statusColor}
                                size="small"
                                variant="outlined"
                            />
                        </Stack>
                        <Typography color="text.secondary" variant="body2">
                            {tile.service.description}
                        </Typography>
                        <ServiceTags tags={tile.service.tags} />
                    </Stack>
                </Stack>
                <ServiceActions
                    service={tile.service}
                    projectOid={projectOid}
                    computeProjectId={computeProjectId}
                />
            </Stack>
        </Box>
    );
}
