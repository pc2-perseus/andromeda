import { useQuery } from "@tanstack/react-query";
import getServiceCatalogItems from "../api/getServiceCatalogItems.ts";

export default function useServiceCatalogItemsQuery() {
    return useQuery({
        queryKey: ["service-catalog", "items"],
        queryFn: getServiceCatalogItems,
    });
}
