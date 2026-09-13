import React from "react";
import { useSearchParams as useReactRouterSearchParams } from "react-router-dom";

type SearchParams = {
    search?: string | null;
    project_types?: string[];
    scientific_fields?: string[];
    page?: number | string | null;
    page_size?: number | string | null;
};

function appendSearchParam(
    searchParams: URLSearchParams,
    key: string,
    value: string | number | null | undefined
) {
    if (value === null || value === undefined) {
        return;
    }

    const stringValue = value.toString();

    if (stringValue.trim().length === 0) {
        return;
    }

    searchParams.append(key, stringValue);
}

function buildSearchParams(params: SearchParams): URLSearchParams {
    const searchParams = new URLSearchParams();

    appendSearchParam(searchParams, "search", params.search);
    appendSearchParam(searchParams, "page", params.page);
    appendSearchParam(searchParams, "page_size", params.page_size);

    params.project_types?.forEach((projectType) => {
        appendSearchParam(searchParams, "project_types", projectType);
    });

    params.scientific_fields?.forEach((scientificField) => {
        appendSearchParam(searchParams, "scientific_fields", scientificField);
    });

    return searchParams;
}

export default function useSearchParams(): [
    URLSearchParams,
    (params: SearchParams) => void,
] {
    const [searchParams, setReactRouterSearchParams] =
        useReactRouterSearchParams();

    const setSearchParams = React.useCallback(
        (params: SearchParams) => {
            setReactRouterSearchParams(buildSearchParams(params));
        },
        [setReactRouterSearchParams]
    );

    return React.useMemo(
        () => [searchParams, setSearchParams],
        [searchParams, setSearchParams]
    );
}
