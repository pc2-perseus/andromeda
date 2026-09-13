import { useMutation, useQueryClient } from "@tanstack/react-query";

import addPublication, {
    type AddPublicationPayload,
} from "../api/addPublication.ts";

export default function useAddPublicationMutation(projectId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: Omit<AddPublicationPayload, "project_oid">) =>
            addPublication({ ...payload, project_oid: projectId }),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["project-management", projectId, "publications"],
            });
            await queryClient.invalidateQueries({
                queryKey: ["my-project", projectId],
            });
        },
    });
}
