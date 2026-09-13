import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { ServiceCatalogRequest } from "../types/serviceCatalog.ts";

export default async function getServiceCatalogUserRequests({
    projectOid,
    computeProjectId,
}: {
    projectOid: string;
    computeProjectId?: string;
}): Promise<ServiceCatalogRequest[]> {
    const params = new URLSearchParams({ project_oid: projectOid });

    if (computeProjectId) {
        params.set("compute_project_id", computeProjectId);
    }

    const response = await makeAPICall<{ requests: ServiceCatalogRequest[] }>(
        HTTPMethod.GET,
        `/perseus/service/Andromeda/service-catalog/requests-user?${params.toString()}`
    );

    return response.requests;
}
