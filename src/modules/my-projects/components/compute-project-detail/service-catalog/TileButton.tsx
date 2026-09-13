import React from "react";
import { Box, ButtonBase, Chip, Stack, Typography } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

import useServiceCatalogStatusDotColor from "../../../hooks/useServiceCatalogStatusDotColor.ts";
import useServiceCatalogStatusLabel from "../../../hooks/useServiceCatalogStatusLabel.ts";
import type { ServiceTile } from "../../../types/serviceCatalog.ts";
import ServiceCatalogMedia from "./ServiceCatalogMedia.tsx";

export default function TileButton({
    tile,
    selected,
    muted,
    locked,
    onClick,
}: {
    tile: ServiceTile;
    selected: boolean;
    muted?: boolean;
    locked?: boolean;
    onClick: () => void;
}): React.ReactElement {
    const statusDotColor = useServiceCatalogStatusDotColor(
        tile.availableItem.status
    );
    const statusLabel = useServiceCatalogStatusLabel(tile.availableItem.status);

    return (
        <ButtonBase
            onClick={onClick}
            sx={{
                alignItems: "stretch",
                border: 1,
                borderColor: selected ? "primary.main" : "divider",
                borderRadius: 1,
                bgcolor: "background.paper",
                display: "flex",
                flexDirection: "column",
                height: 86,
                opacity: muted ? 0.48 : 1,
                p: 1,
                position: "relative",
                boxShadow: selected
                    ? (theme) => `0 0 0 1px ${theme.palette.primary.main}`
                    : "none",
                textAlign: "center",
                width: "100%",
                "&:hover": {
                    bgcolor: "background.paper",
                    borderColor: selected ? "primary.main" : "primary.light",
                },
            }}
        >
            {locked ? (
                <LockIcon
                    sx={{
                        color: "text.disabled",
                        fontSize: 14,
                        position: "absolute",
                        right: 8,
                        top: 8,
                    }}
                />
            ) : (
                <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{
                        alignItems: "center",
                        minHeight: 16,
                        position: "absolute",
                        right: 8,
                        top: 7,
                    }}
                >
                    <Box
                        component="span"
                        sx={{
                            bgcolor: statusDotColor,
                            borderRadius: "50%",
                            height: 6,
                            width: 6,
                        }}
                    />
                    <Typography
                        variant="caption"
                        sx={{
                            color: statusDotColor,
                            fontSize: 10,
                            lineHeight: 1,
                        }}
                    >
                        {statusLabel}
                    </Typography>
                </Stack>
            )}
            <Stack
                spacing={0.5}
                sx={{
                    alignItems: "center",
                    height: "100%",
                    justifyContent: "center",
                    width: "100%",
                }}
            >
                <Box
                    sx={{
                        color: locked ? "text.disabled" : "primary.main",
                        display: "flex",
                        height: 30,
                        "& svg, & .material-symbols-outlined": {
                            fontSize: 30,
                        },
                        "& img": {
                            filter: locked ? "grayscale(1)" : undefined,
                        },
                    }}
                >
                    <ServiceCatalogMedia service={tile.service} size={30} />
                </Box>
                <Typography
                    variant="subtitle2"
                    sx={{
                        display: "-webkit-box",
                        fontSize: 12,
                        fontWeight: 700,
                        lineHeight: 1.18,
                        overflow: "hidden",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: 2,
                    }}
                >
                    {tile.service.name}
                </Typography>
                {tile.pendingRequest ? (
                    <Chip
                        label="Request pending"
                        size="small"
                        variant="outlined"
                        sx={{
                            bottom: 6,
                            height: 18,
                            position: "absolute",
                            ".MuiChip-label": {
                                fontSize: 10,
                                px: 0.75,
                            },
                        }}
                    />
                ) : null}
            </Stack>
        </ButtonBase>
    );
}
