import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { Publication } from "../../../types/perseus/Publication.ts";

export default async function getPublications(
    projectId: string
): Promise<Publication[]> {
    const response = await makeAPICall<{ publications: Publication[] }>(
        HTTPMethod.GET,
        `/perseus/service/Andromeda/publications?project_oid=${encodeURIComponent(projectId)}`
    );

    return response.publications;
}
