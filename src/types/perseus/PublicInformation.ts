import { type DatabaseItem, DatabaseItemParams } from "./DatabaseItem.ts";

export type PublicInformation = DatabaseItem & {
    approval: boolean;
    rejection_reason: string | null;
    title: string | null;
    description: string | null;
    links: string[];
};

export const PublicInformationParams: PublicInformation = {
    ...DatabaseItemParams,
    approval: true,
    rejection_reason: null,
    title: null,
    description: null,
    links: [],
};
