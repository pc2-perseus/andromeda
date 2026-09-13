import React from "react";

import type { ServiceCatalogAction } from "../types/serviceCatalog.ts";

export default function useServiceCatalogActionLabel(
    action: ServiceCatalogAction
): string {
    return React.useMemo(
        () =>
            action.action_type
                .toLowerCase()
                .split("_")
                .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                .join(" "),
        [action.action_type]
    );
}
