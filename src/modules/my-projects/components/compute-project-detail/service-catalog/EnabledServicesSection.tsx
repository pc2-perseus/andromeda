import React from "react";
import { Alert, Stack } from "@mui/material";

import type { ServiceTile } from "../../../types/serviceCatalog.ts";
import SectionLabel from "./SectionLabel.tsx";
import ServiceDetails from "./ServiceDetails.tsx";
import TileButton from "./TileButton.tsx";
import TileGrid from "./TileGrid.tsx";
import TileSkeletons from "./TileSkeletons.tsx";

export default function EnabledServicesSection({
    enabledTiles,
    isPending,
    projectOid,
    selectedEnabledServiceOid,
    onSelectEnabledService,
}: {
    enabledTiles: ServiceTile[];
    isPending: boolean;
    projectOid: string;
    selectedEnabledServiceOid: string | null;
    onSelectEnabledService: (serviceOid: string | null) => void;
}): React.ReactElement {
    const selectedEnabledTile =
        enabledTiles.find(
            (tile) => tile.service._id === selectedEnabledServiceOid
        ) ??
        enabledTiles[0] ??
        null;

    return (
        <Stack spacing={2}>
            <SectionLabel>Your services</SectionLabel>
            {isPending ? (
                <TileSkeletons />
            ) : enabledTiles.length === 0 ? (
                <Alert severity="info">
                    No services are enabled for your account in this compute
                    project.
                </Alert>
            ) : (
                <TileGrid>
                    {enabledTiles.map((tile) => (
                        <TileButton
                            key={tile.service._id ?? tile.service.name}
                            tile={tile}
                            selected={
                                selectedEnabledTile?.service._id ===
                                tile.service._id
                            }
                            onClick={() =>
                                onSelectEnabledService(tile.service._id)
                            }
                        />
                    ))}
                </TileGrid>
            )}
            {selectedEnabledTile ? (
                <ServiceDetails
                    tile={selectedEnabledTile}
                    projectOid={projectOid}
                />
            ) : null}
        </Stack>
    );
}
