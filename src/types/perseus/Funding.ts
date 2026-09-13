import { type DatabaseItem, DatabaseItemParams } from "./DatabaseItem.ts";

export type Funding = DatabaseItem & {
    agency: string;
    identifier: string | null;
};

export const FundingParams: Funding = {
    ...DatabaseItemParams,
    agency: "",
    identifier: null,
};
