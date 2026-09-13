import type { ThesisAuthor } from "../../../utils/publications.ts";

export type PublicationSource =
    "doi" | "bibtex" | "bachelor" | "master" | "phd" | "other";

export type StructuredPublicationSource = Exclude<
    PublicationSource,
    "doi" | "bibtex"
>;

export type AddPublicationFormState = {
    source: PublicationSource;
    doi: string;
    bibtex: string;
    title: string;
    year: string;
    organization: string;
    abstract: string;
    authors: ThesisAuthor[];
};

export type AddPublicationErrors = Partial<
    Record<
        | "doi"
        | "bibtex"
        | "title"
        | "year"
        | "organization"
        | "authors"
        | "abstract",
        string
    >
>;
