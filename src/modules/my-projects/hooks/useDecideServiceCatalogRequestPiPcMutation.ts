import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import decideServiceCatalogRequestPiPc from "../api/decideServiceCatalogRequestPiPc.ts";
import type { ServiceCatalogRequestDecisionPayload } from "../types/serviceCatalog.ts";

export default function useDecideServiceCatalogRequestPiPcMutation(
    projectOid: string
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ServiceCatalogRequestDecisionPayload) =>
            decideServiceCatalogRequestPiPc(payload),
        onSuccess: async (_, { decision }) => {
            enqueueSnackbar(
                `Request was ${decision ? "approved" : "rejected"}.`,
                { variant: "success" }
            );
            await queryClient.invalidateQueries({
                queryKey: ["project-management", projectOid, "service-catalog"],
            });
            await queryClient.invalidateQueries({
                queryKey: ["my-project", projectOid],
            });
        },
        onError: () => {
            enqueueSnackbar("The request decision could not be saved.", {
                variant: "error",
            });
        },
    });
}
