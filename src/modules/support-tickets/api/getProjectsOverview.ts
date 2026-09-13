import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type {
    SupportTicketProjectOverviewItem,
    SupportTicketProjectOverviewResponse,
} from "../types/ProjectOverview.ts";

export default async function getProjectsOverview(): Promise<
    SupportTicketProjectOverviewItem[]
> {
    const response = await makeAPICall<SupportTicketProjectOverviewResponse>(
        HTTPMethod.GET,
        "/perseus/service/Andromeda/projects/overview"
    );

    return response.items;
}
