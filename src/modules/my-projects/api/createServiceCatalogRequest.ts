import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type {
    ServiceCatalogRequest,
    ServiceCatalogRequestPayload,
} from "../types/serviceCatalog.ts";

export default async function createServiceCatalogRequest(
    payload: ServiceCatalogRequestPayload
): Promise<ServiceCatalogRequest> {
    return await makeAPICall<ServiceCatalogRequest>(
        HTTPMethod.POST,
        "/perseus/service/Andromeda/service-catalog/request",
        payload
    );
}
