import { useQuery } from "@tanstack/react-query";

import getPublications from "../api/getPublications.ts";

export default function useProjectPublicationsQuery(projectId: string) {
    return useQuery({
        queryKey: ["project-management", projectId, "publications"],
        queryFn: () => getPublications(projectId),
        enabled: projectId !== "",
    });
}
