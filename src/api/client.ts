import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";

import { APIError } from "./APIError.ts";

function notifyRateLimit(error: unknown): void {
    if (error instanceof APIError && error.code === 429) {
        enqueueSnackbar(
            "Too many requests. Please wait a few minutes and try again.",
            {
                key: "rate-limit",
                preventDuplicate: true,
                variant: "error",
            }
        );
    }
}

export const client = new QueryClient({
    queryCache: new QueryCache({ onError: notifyRateLimit }),
    mutationCache: new MutationCache({ onError: notifyRateLimit }),
});
