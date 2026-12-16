import { useQuery } from "@tanstack/react-query";
import getResourceData from "../api/getResourceData.ts";

export default function useResourcesQuery() {
    return useQuery({
        queryKey: ["resource-data"],
        queryFn: getResourceData,
        retry: false,
    });
}
