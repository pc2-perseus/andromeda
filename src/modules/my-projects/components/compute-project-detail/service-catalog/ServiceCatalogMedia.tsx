import React from "react";
import { Box, Icon } from "@mui/material";
import AppsIcon from "@mui/icons-material/Apps";

import type { ServiceCatalogItem } from "../../../types/serviceCatalog.ts";

function materialSymbolName(icon: string): string {
    return icon
        .trim()
        .replace(/Icon$/i, "")
        .replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
        .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
        .replace(/[-\s]+/g, "_")
        .toLowerCase();
}

function iconFor(icon: ServiceCatalogItem["icon"]): React.ReactElement {
    if (!icon?.trim()) {
        return <AppsIcon />;
    }

    return (
        <Icon baseClassName="material-symbols-outlined">
            {materialSymbolName(icon)}
        </Icon>
    );
}

export default function ServiceCatalogMedia({
    service,
    size = 28,
}: {
    service: ServiceCatalogItem;
    size?: number;
}): React.ReactElement {
    if (!service.icon && service.image_url) {
        return (
            <Box
                component="img"
                src={service.image_url}
                alt=""
                sx={{
                    display: "block",
                    height: size,
                    objectFit: "contain",
                    width: size,
                }}
            />
        );
    }

    return iconFor(service.icon);
}
