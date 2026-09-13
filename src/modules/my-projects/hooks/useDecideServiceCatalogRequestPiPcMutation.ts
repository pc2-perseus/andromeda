import { useMutation, useQueryClient } from "@tanstack/react-query";
import decideServiceCatalogRequestPiPc from "../api/decideServiceCatalogRequestPiPc.ts";
import type { ServiceCatalogRequestDecisionPayload } from "../types/serviceCatalog.ts";

export default function useDecideServiceCatalogRequestPiPcMutation(
    projectOid: string
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ServiceCatalogRequestDecisionPayload) =>
            decideServiceCatalogRequestPiPc(payload),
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
