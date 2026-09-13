import { useQuery } from "@tanstack/react-query";
import getServiceCatalogUserRequests from "../api/getServiceCatalogUserRequests.ts";

export default function useServiceCatalogUserRequestsQuery({
    projectOid,
    computeProjectId,
}: {
    projectOid: string;
    computeProjectId: string;
}) {
    return useQuery({
        queryKey: [
            "project-management",
            projectOid,
            "service-catalog",
            "requests-user",
            computeProjectId,
        ],
        queryFn: () =>
            getServiceCatalogUserRequests({ projectOid, computeProjectId }),
        enabled: Boolean(projectOid && computeProjectId),
    });
}
