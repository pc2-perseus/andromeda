import { useQuery } from "@tanstack/react-query";
import getPublicProject from "../api/getPublicProject.ts";

export default function useProjectQuery(projectOid: string) {
    return useQuery({
        queryKey: ["public-project", projectOid],
        queryFn: () => getPublicProject(projectOid),
        enabled: projectOid.length > 0,
    });
}
