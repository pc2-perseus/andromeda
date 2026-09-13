import makeAPICall from "../../../api/makeAPICall.ts";
import { HTTPMethod } from "../../../api/HTTPMethod.ts";
import isoToDates from "../../../utils/isoToDates.ts";
import type {
    PublicProjectOverview,
    PublicProjectOverviewListResponse,
    PublicProjectOverviewQuery,
} from "../types/PublicProjectOverview.ts";

function buildQueryString(query: PublicProjectOverviewQuery): string {
    const params = new URLSearchParams();

    if (query.search !== undefined && query.search.trim().length > 0) {
        params.set("search", query.search.trim());
    }

    query.projectTypes?.forEach((projectType) => {
        params.append("project_types", projectType);
    });

    query.scientificFields?.forEach((scientificField) => {
        params.append("scientific_fields", scientificField);
    });

    if (query.page !== undefined) {
        params.set("page", query.page.toString());
    }

    if (query.pageSize !== undefined) {
        params.set("page_size", query.pageSize.toString());
    }

    const queryString = params.toString();
    return queryString.length > 0 ? `?${queryString}` : "";
}

export default async function getPublicProjectOverview(
    query: PublicProjectOverviewQuery
): Promise<PublicProjectOverviewListResponse> {
    const response = await makeAPICall<
        Partial<PublicProjectOverviewListResponse>
    >(
        HTTPMethod.GET,
        `/perseus/service/Andromeda/project-overview${buildQueryString(query)}`
    );

    const parsed = isoToDates(response);

    return {
        count: parsed.count ?? 0,
        items: (parsed.items ?? []).map(normalizeProject),
    };
}

export function normalizeProject(
    project: Partial<PublicProjectOverview>
): PublicProjectOverview {
    const publicInformation: Partial<
        PublicProjectOverview["public_information"]
    > = project.public_information ?? {};

    return {
        project_oid: project.project_oid ?? "",
        start: project.start ?? new Date(NaN),
        end: project.end ?? new Date(NaN),
        project_type: project.project_type ?? null,
        scientific_fields:
            project.scientific_fields?.map((field) => ({
                _id: null,
                version: field.version ?? "",
                subject_id: field.subject_id ?? "",
                name: field.name ?? null,
                research_area: field.research_area ?? null,
                scientific_discipline: field.scientific_discipline ?? null,
            })) ?? [],
        public_information: {
            title: publicInformation.title ?? null,
            description: publicInformation.description ?? null,
            links: publicInformation.links ?? [],
        },
        principal_investigator: project.principal_investigator ?? null,
        affiliation: project.affiliation ?? null,
        public_image_url: project.public_image_url ?? null,
    };
}
