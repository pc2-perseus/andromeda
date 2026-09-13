import React from "react";
import { Chip } from "@mui/material";

import type { ServiceCatalogAvailableItem } from "../../../types/serviceCatalog.ts";

export default function StateChip({
    status,
}: {
    status: ServiceCatalogAvailableItem["status"];
}): React.ReactElement {
    if (!status) {
        return <Chip label="Unknown" size="small" variant="outlined" />;
    }

    const color =
        status === "ONLINE"
            ? "success"
            : status === "INITIALIZING"
              ? "warning"
              : "default";

    return (
        <Chip label={status} size="small" color={color} variant="outlined" />
    );
}
