import React from "react";
import { Stack } from "@mui/material";

import type { MyProject } from "../../../types/project.ts";
import type { ServiceCatalogItem } from "../../../types/serviceCatalog.ts";
import DisabledServicesTable from "./DisabledServicesTable.tsx";
import EnabledServices from "./EnabledServices.tsx";
import EnableServiceDialog from "./EnableServiceDialog.tsx";
import RequestsTable from "./RequestsTable.tsx";

export default function ServiceCatalogManagement({
    project,
}: {
    project: MyProject;
}): React.ReactElement {
    const projectOid = project._id as string;
    const [selectedService, setSelectedService] =
        React.useState<ServiceCatalogItem | null>(null);

    return (
        <Stack spacing={3}>
            <RequestsTable projectOid={projectOid} />
            <EnabledServices
                projectOid={projectOid}
                onEnable={setSelectedService}
            />
            <DisabledServicesTable
                projectOid={projectOid}
                onEnable={setSelectedService}
            />
            <EnableServiceDialog
                key={selectedService?._id ?? "closed"}
                open={Boolean(selectedService)}
                project={project}
                service={selectedService}
                onClose={() => setSelectedService(null)}
            />
        </Stack>
    );
}
