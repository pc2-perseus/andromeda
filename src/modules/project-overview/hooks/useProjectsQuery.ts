import { useQuery } from "@tanstack/react-query";
import getPublicProjectOverview from "../api/getPublicProjectOverview.ts";
import type { PublicProjectOverviewQuery } from "../types/PublicProjectOverview.ts";

export default function useProjectsQuery(query: PublicProjectOverviewQuery) {
    return useQuery({
        queryKey: ["public-project-overview", query],
        queryFn: () => getPublicProjectOverview(query),
    });
}
