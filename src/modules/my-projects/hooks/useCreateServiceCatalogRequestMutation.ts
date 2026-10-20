import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import { APIError } from "../../../api/APIError.ts";
import createServiceCatalogRequest from "../api/createServiceCatalogRequest.ts";
import type { ServiceCatalogRequestPayload } from "../types/serviceCatalog.ts";

export default function useCreateServiceCatalogRequestMutation(
    projectOid: string,
    messages: {
        success: string;
        error: string;
        conflict?: string;
    }
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (
            payload:
                ServiceCatalogRequestPayload | ServiceCatalogRequestPayload[]
        ) =>
            Promise.all(
                (Array.isArray(payload) ? payload : [payload]).map(
                    createServiceCatalogRequest
                )
            ),
        onSuccess: async () => {
            enqueueSnackbar(messages.success, { variant: "success" });
            await queryClient.invalidateQueries({
                queryKey: ["project-management", projectOid, "service-catalog"],
            });
            await queryClient.invalidateQueries({
                queryKey: ["my-project", projectOid],
            });
        },
        onError: (error) => {
            enqueueSnackbar(
                error instanceof APIError && error.code === 409
                    ? (messages.conflict ?? messages.error)
                    : messages.error,
                { variant: "error" }
            );
        },
    });
}
