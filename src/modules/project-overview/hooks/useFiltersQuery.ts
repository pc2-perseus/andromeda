import { useQuery } from "@tanstack/react-query";
import getPublicProjectOverviewFilters from "../api/getPublicProjectOverviewFilters.ts";

export default function useFiltersQuery() {
    return useQuery({
        queryKey: ["public-project-overview-filters"],
        queryFn: getPublicProjectOverviewFilters,
    });
}
