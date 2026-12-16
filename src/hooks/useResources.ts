import useResourcesQuery from "./useResourcesQuery.ts";

export default function useResources() {
    const query = useResourcesQuery();
    return {
        clusters: query.data?.clusters ?? [],
        resources: query.data?.resources ?? [],
        isLoading: query.isLoading,
        isError: query.isError,
    };
}
