import React from "react";
import { Stack, Typography } from "@mui/material";

import type { ServiceTile } from "../../../types/serviceCatalog.ts";
import SectionLabel from "./SectionLabel.tsx";
import TileButton from "./TileButton.tsx";
import TileGrid from "./TileGrid.tsx";
import TileSkeletons from "./TileSkeletons.tsx";

export default function RequestableServicesSection({
    isPending,
    requestableTiles,
    onRequest,
}: {
    isPending: boolean;
    requestableTiles: ServiceTile[];
    onRequest: (tile: ServiceTile) => void;
}): React.ReactElement {
    return (
        <Stack spacing={2}>
            <SectionLabel>Available - request access</SectionLabel>
            {isPending ? (
                <TileSkeletons />
            ) : requestableTiles.length === 0 ? (
                <Typography color="text.secondary" variant="body2">
                    No additional services are available for request.
                </Typography>
            ) : (
                <TileGrid>
                    {requestableTiles.map((tile) => (
                        <TileButton
                            key={tile.service._id ?? tile.service.name}
                            tile={tile}
                            locked
                            muted={tile.pendingRequest}
                            selected={false}
                            onClick={() => onRequest(tile)}
                        />
                    ))}
                </TileGrid>
            )}
        </Stack>
    );
}
