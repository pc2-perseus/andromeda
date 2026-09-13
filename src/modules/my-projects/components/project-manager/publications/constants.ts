import type { PublicationSource } from "./types.ts";

export const PUBLICATION_SOURCE_OPTIONS: {
    label: string;
    value: PublicationSource;
}[] = [
    { label: "DOI", value: "doi" },
    { label: "BibTeX", value: "bibtex" },
    { label: "Bachelor's thesis", value: "bachelor" },
    { label: "Master's thesis", value: "master" },
    { label: "PhD thesis", value: "phd" },
    { label: "Other", value: "other" },
];
