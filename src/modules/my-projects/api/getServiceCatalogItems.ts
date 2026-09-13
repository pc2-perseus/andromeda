import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { ServiceCatalogItem } from "../types/serviceCatalog.ts";

export default async function getServiceCatalogItems(): Promise<
    ServiceCatalogItem[]
> {
    const response = await makeAPICall<{ services: ServiceCatalogItem[] }>(
        HTTPMethod.GET,
        "/perseus/service/Andromeda/service-catalog/items"
    );

    return response.services;
}
