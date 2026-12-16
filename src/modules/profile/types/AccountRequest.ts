export type AccountRequestStatus = "OPEN" | "APPROVED" | "DENIED";

export interface AccountRequestResponse {
    status: AccountRequestStatus | null;
}

export type AccountRequestSubmission = {
    tos_confirmation: boolean;
    privacy_policy_confirmation: boolean;
};
