import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { ServiceCatalogRequest } from "../types/serviceCatalog.ts";

export default async function getServiceCatalogPiPcRequests(
    projectOid: string
): Promise<ServiceCatalogRequest[]> {
    const params = new URLSearchParams({ project_oid: projectOid });
    const response = await makeAPICall<{ requests: ServiceCatalogRequest[] }>(
        HTTPMethod.GET,
        `/perseus/service/Andromeda/service-catalog/requests-pi-pc?${params.toString()}`
    );

    return response.requests;
}
