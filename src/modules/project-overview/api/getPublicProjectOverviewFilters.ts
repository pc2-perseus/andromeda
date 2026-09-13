import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import type { PublicProjectOverviewFiltersResponse } from "../types/PublicProjectOverview.ts";

export default async function getPublicProjectOverviewFilters(): Promise<PublicProjectOverviewFiltersResponse> {
    const response = await makeAPICall<
        Partial<PublicProjectOverviewFiltersResponse>
    >(HTTPMethod.GET, "/perseus/service/Andromeda/project-overview/filters");

    return {
        project_types: response.project_types ?? [],
        scientific_fields:
            response.scientific_fields?.map((field) => ({
                _id: field._id ?? null,
                version: field.version,
                subject_id: field.subject_id,
                name: field.name ?? null,
                research_area: field.research_area ?? null,
                scientific_discipline: field.scientific_discipline ?? null,
            })) ?? [],
    };
}
