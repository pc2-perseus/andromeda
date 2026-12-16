import { useMutation, useQueryClient } from "@tanstack/react-query";
import { APIError } from "../../../api/APIError.ts";
import submitAccountRequest from "../api/submitAccountRequest.ts";
import { accountRequestQueryKey } from "./useAccountRequestQuery.ts";
import type { AccountRequestSubmission } from "../types/AccountRequest.ts";

export const submitAccountRequestMutationKey = [
    "account-request",
    "submit",
] as const;

export default function useSubmitAccountRequestMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: submitAccountRequestMutationKey,
        mutationFn: (submission: AccountRequestSubmission) =>
            submitAccountRequest(submission),
        onSuccess: async (response) => {
            await queryClient.cancelQueries({
                queryKey: accountRequestQueryKey,
            });
            queryClient.setQueryData(accountRequestQueryKey, response);
        },
        onError: async (error) => {
            if (error instanceof APIError && error.code === 409) {
                await queryClient.invalidateQueries({
                    queryKey: accountRequestQueryKey,
                });
            }
        },
    });
}
