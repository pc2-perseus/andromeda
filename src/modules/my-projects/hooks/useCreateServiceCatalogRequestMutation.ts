import { useMutation, useQueryClient } from "@tanstack/react-query";
import createServiceCatalogRequest from "../api/createServiceCatalogRequest.ts";
import type { ServiceCatalogRequestPayload } from "../types/serviceCatalog.ts";

export default function useCreateServiceCatalogRequestMutation(
    projectOid: string
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ServiceCatalogRequestPayload) =>
            createServiceCatalogRequest(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["project-management", projectOid, "service-catalog"],
            });
            await queryClient.invalidateQueries({
                queryKey: ["my-project", projectOid],
            });
        },
    });
}
