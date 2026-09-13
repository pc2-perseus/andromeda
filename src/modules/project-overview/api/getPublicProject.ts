import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import isoToDates from "../../../utils/isoToDates.ts";
import type { PublicProjectOverview } from "../types/PublicProjectOverview.ts";
import { normalizeProject } from "./getPublicProjectOverview.ts";

export default async function getPublicProject(
    projectOid: string
): Promise<PublicProjectOverview> {
    const response = await makeAPICall<Partial<PublicProjectOverview>>(
        HTTPMethod.GET,
        `/perseus/service/Andromeda/project-overview/${encodeURIComponent(
            projectOid
        )}`
    );

    return normalizeProject(isoToDates(response));
}
