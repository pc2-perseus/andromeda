import React from "react";

import type { ServiceCatalogAvailableItem } from "../types/serviceCatalog.ts";

export default function useServiceCatalogStatusColor(
    status: ServiceCatalogAvailableItem["status"]
): "success" | "warning" | "error" | "default" {
    return React.useMemo(() => {
        switch (status) {
            case "ONLINE":
                return "success";
            case "INITIALIZING":
                return "warning";
            case "OFFLINE":
                return "error";
            default:
                return "default";
        }
    }, [status]);
}
