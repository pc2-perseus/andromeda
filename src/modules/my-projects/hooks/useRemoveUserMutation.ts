import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import removeUser from "../api/removeUser.ts";

export default function useRemoveUserMutation(projectId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            computeProjectId,
            personId,
        }: {
            computeProjectId: string;
            personId: string;
        }) =>
            removeUser({
                projectId,
                computeProjectId,
                personId,
            }),
        onSuccess: async (_, { computeProjectId }) => {
            enqueueSnackbar(`User was removed from ${computeProjectId}.`, {
                variant: "success",
            });
            await queryClient.invalidateQueries({
                queryKey: ["project-management", projectId, "users"],
            });
        },
        onError: () => {
            enqueueSnackbar("The project membership could not be updated.", {
                variant: "error",
            });
        },
    });
}
