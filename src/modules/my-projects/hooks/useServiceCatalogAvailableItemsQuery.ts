import { useQuery } from "@tanstack/react-query";
import getServiceCatalogAvailableItems from "../api/getServiceCatalogAvailableItems.ts";

export default function useServiceCatalogAvailableItemsQuery(
    projectOid: string
) {
    return useQuery({
        queryKey: [
            "project-management",
            projectOid,
            "service-catalog",
            "available",
        ],
        queryFn: () => getServiceCatalogAvailableItems(projectOid),
        enabled: Boolean(projectOid),
    });
}
