import type { DatabaseItem } from "./DatabaseItem.ts";
import type { PublicationDetails } from "./PublicationDetails.ts";

export type Publication = DatabaseItem & {
    type: "doi" | "bibtex" | "bachelor" | "master" | "phd" | "other";
    content: string;
    abstract?: string | null;
    details: PublicationDetails[];
};
