import { useQuery } from "@tanstack/react-query";
import getProjectsOverview from "../api/getProjectsOverview.ts";

export default function useProjectsOverviewQuery() {
    return useQuery({
        queryKey: ["support-tickets", "projects-overview"],
        queryFn: getProjectsOverview,
    });
}
