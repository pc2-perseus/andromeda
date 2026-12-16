import { useQuery } from "@tanstack/react-query";
import getAccountRequest from "../api/getAccountRequest.ts";

export const accountRequestQueryKey = ["account-request"] as const;

export default function useAccountRequestQuery({
    enabled = false,
}: { enabled?: boolean } = {}) {
    return useQuery({
        queryKey: accountRequestQueryKey,
        queryFn: getAccountRequest,
        enabled,
    });
}
