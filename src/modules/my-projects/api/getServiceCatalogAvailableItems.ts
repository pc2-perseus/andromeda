import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { ServiceCatalogAvailableItem } from "../types/serviceCatalog.ts";

export default async function getServiceCatalogAvailableItems(
    projectOid: string
): Promise<ServiceCatalogAvailableItem[]> {
    const params = new URLSearchParams({ project_oid: projectOid });
    const response = await makeAPICall<{
        available: ServiceCatalogAvailableItem[];
    }>(
        HTTPMethod.GET,
        `/perseus/service/Andromeda/service-catalog/available?${params.toString()}`
    );

    return response.available;
}
