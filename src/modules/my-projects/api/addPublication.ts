import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";

export type AddPublicationPayload = {
    project_oid: string;
    ptype: "doi" | "bibtex";
    content: string;
    abstract?: string;
};

export default async function addPublication(
    payload: AddPublicationPayload
): Promise<void> {
    await makeAPICall<Record<string, never>>(
        HTTPMethod.POST,
        "/perseus/service/Andromeda/publications",
        payload
    );
}
