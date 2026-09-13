import { useQuery } from "@tanstack/react-query";
import getServiceCatalogPiPcRequests from "../api/getServiceCatalogPiPcRequests.ts";

export default function useServiceCatalogPiPcRequestsQuery(projectOid: string) {
    return useQuery({
        queryKey: [
            "project-management",
            projectOid,
            "service-catalog",
            "requests-pi-pc",
        ],
        queryFn: () => getServiceCatalogPiPcRequests(projectOid),
        enabled: Boolean(projectOid),
    });
}
