import React from "react";

import type { ServiceCatalogAvailableItem } from "../types/serviceCatalog.ts";

export default function useServiceCatalogStatusDotColor(
    status: ServiceCatalogAvailableItem["status"]
): string {
    return React.useMemo(() => {
        switch (status) {
            case "ONLINE":
                return "success.main";
            case "INITIALIZING":
                return "warning.main";
            case "OFFLINE":
                return "error.main";
            default:
                return "text.disabled";
        }
    }, [status]);
}
