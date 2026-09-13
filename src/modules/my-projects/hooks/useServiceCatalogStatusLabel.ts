import React from "react";

import type { ServiceCatalogAvailableItem } from "../types/serviceCatalog.ts";

export default function useServiceCatalogStatusLabel(
    status: ServiceCatalogAvailableItem["status"]
): string {
    return React.useMemo(
        () =>
            status
                ? status.charAt(0) + status.slice(1).toLowerCase()
                : "Unknown",
        [status]
    );
}
