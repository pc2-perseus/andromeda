import React from "react";
import {
    Card,
    CardContent,
    Chip,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import useServiceCatalogTiles from "../../../hooks/useServiceCatalogTiles.ts";
import type { MyProject } from "../../../types/project.ts";
import type { ServiceTile } from "../../../types/serviceCatalog.ts";
import EnabledServicesSection from "./EnabledServicesSection.tsx";
import RequestAccessDialog from "./RequestAccessDialog.tsx";
import RequestableServicesSection from "./RequestableServicesSection.tsx";
import ServiceCatalogError from "./ServiceCatalogError.tsx";
import TagFilter from "./TagFilter.tsx";

export default function ServiceCatalogCard({
    project,
}: {
    project: MyProject;
}): React.ReactElement {
    const projectOid = project._id as string;
    const [selectedTag, setSelectedTag] = React.useState("all");
    const [selectedEnabledServiceOid, setSelectedEnabledServiceOid] =
        React.useState<string | null>(null);
    const [requestTile, setRequestTile] = React.useState<ServiceTile | null>(
        null
    );
    const { enabledTiles, hasError, isPending, requestableTiles, tags } =
        useServiceCatalogTiles({ projectOid, selectedTag });

    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={3.5}>
                    <Stack spacing={0.75}>
                        <Typography variant="h5">
                            HPC Service Catalog
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                            Browse and access scientific computing services
                            available to your account.
                        </Typography>
                    </Stack>
                    <ServiceCatalogError hasError={hasError} />
                    <TagFilter
                        isPending={isPending}
                        selectedTag={selectedTag}
                        tags={tags}
                        onSelectTag={setSelectedTag}
                    />
                    <EnabledServicesSection
                        enabledTiles={enabledTiles}
                        isPending={isPending}
                        projectOid={projectOid}
                        selectedEnabledServiceOid={selectedEnabledServiceOid}
                        onSelectEnabledService={setSelectedEnabledServiceOid}
                    />
                    <Divider>
                        <Chip
                            label="Access Restricted"
                            size="small"
                            variant="outlined"
                        />
                    </Divider>
                    <RequestableServicesSection
                        isPending={isPending}
                        requestableTiles={requestableTiles}
                        onRequest={setRequestTile}
                    />
                </Stack>
            </CardContent>
            <RequestAccessDialog
                projectOid={projectOid}
                tile={requestTile}
                onClose={() => setRequestTile(null)}
            />
        </Card>
    );
}
