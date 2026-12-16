import makeAPICall from "./makeAPICall.ts";
import { HTTPMethod } from "./HTTPMethod.ts";
import type { Cluster } from "../types/perseus/Cluster.ts";
import type { Resource } from "../types/perseus/Resource.ts";

export type ResourceData = {
    clusters: Cluster[];
    resources: Resource[];
};

export default async function getResourceData(): Promise<ResourceData> {
    return makeAPICall<ResourceData>(
        HTTPMethod.GET,
        "/perseus/service/ResourceManager/all"
    );
}
