import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type {
    ServiceCatalogRequest,
    ServiceCatalogRequestDecisionPayload,
} from "../types/serviceCatalog.ts";

export default async function decideServiceCatalogRequestPiPc(
    payload: ServiceCatalogRequestDecisionPayload
): Promise<ServiceCatalogRequest> {
    return await makeAPICall<ServiceCatalogRequest>(
        HTTPMethod.POST,
        "/perseus/service/Andromeda/service-catalog/request-decision/pi-pc",
        payload
    );
}
