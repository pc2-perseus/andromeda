import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import addUser from "../api/addUser.ts";

export default function useAddUserMutation(projectId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            computeProjectId,
            personId,
        }: {
            computeProjectId: string;
            personId: string;
        }) =>
            addUser({
                projectId: projectId,
                computeProjectId,
                personId: personId,
            }),
        onSuccess: async (_, { computeProjectId }) => {
            enqueueSnackbar(`User was added to ${computeProjectId}.`, {
                variant: "success",
            });
            await queryClient.invalidateQueries({
                queryKey: ["project-management", projectId],
            });
            await queryClient.invalidateQueries({
                queryKey: ["my-project", projectId],
            });
        },
        onError: () => {
            enqueueSnackbar("The project membership could not be updated.", {
                variant: "error",
            });
        },
    });
}
