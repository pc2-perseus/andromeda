import type { ScientificField } from "../../../types/perseus/ScientificField.ts";

export type PublicProjectOverview = {
    project_oid: string;
    start: Date;
    end: Date;
    project_type: string | null;
    scientific_fields: ScientificField[];
    public_information: {
        title: string | null;
        description: string | null;
        links: string[];
    };
    principal_investigator: string | null;
    affiliation: string | null;
    public_image_url: string | null;
};

export type PublicProjectOverviewListResponse = {
    items: PublicProjectOverview[];
    count: number;
};

export type PublicProjectOverviewQuery = {
    search?: string;
    projectTypes?: string[];
    scientificFields?: string[];
    page?: number;
    pageSize?: number;
};

export type PublicProjectOverviewFiltersResponse = {
    project_types: string[];
    scientific_fields: ScientificField[];
};
