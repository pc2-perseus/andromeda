import React from "react";
import { useParams } from "react-router-dom";

import useAuth from "../../../hooks/useAuth.ts";
import {
    hasServiceCatalogAction,
    isOpenServiceCatalogRequest,
    isServiceEnabledForTarget,
} from "../utils/serviceCatalog.ts";
import type { ServiceTile } from "../types/serviceCatalog.ts";
import useServiceCatalogAvailableItemsQuery from "./useServiceCatalogAvailableItemsQuery.ts";
import useServiceCatalogItemsQuery from "./useServiceCatalogItemsQuery.ts";
import useServiceCatalogUserRequestsQuery from "./useServiceCatalogUserRequestsQuery.ts";

export default function useServiceCatalogTiles({
    projectOid,
    selectedTag,
}: {
    projectOid: string;
    selectedTag: string;
}) {
    const { computeProjectId = "" }: { computeProjectId?: string } =
        useParams();
    const auth = useAuth();
    const {
        data: services = [],
        isPending: servicesIsPending,
        isError: servicesIsError,
    } = useServiceCatalogItemsQuery();
    const {
        data: availableItems = [],
        isPending: availableIsPending,
        isError: availableIsError,
    } = useServiceCatalogAvailableItemsQuery(projectOid);
    const {
        data: requests = [],
        isPending: requestsIsPending,
        isError: requestsIsError,
    } = useServiceCatalogUserRequestsQuery({ projectOid, computeProjectId });

    const servicesById = React.useMemo(
        () =>
            new Map(
                services
                    .filter((service) => service._id)
                    .map((service) => [service._id as string, service])
            ),
        [services]
    );
    const openRequestServiceIds = React.useMemo(
        () =>
            new Set(
                requests
                    .filter(isOpenServiceCatalogRequest)
                    .map((request) => request.service_catalog_item_oid)
            ),
        [requests]
    );
    const availableTiles = React.useMemo<ServiceTile[]>(
        () =>
            availableItems
                .map((availableItem) => {
                    const service = servicesById.get(
                        availableItem.service_catalog_item_oid
                    );

                    return service
                        ? {
                              service,
                              availableItem,
                              pendingRequest: openRequestServiceIds.has(
                                  service._id ?? ""
                              ),
                          }
                        : null;
                })
                .filter((tile): tile is ServiceTile => tile !== null)
                .sort((a, b) => a.service.name.localeCompare(b.service.name)),
        [availableItems, openRequestServiceIds, servicesById]
    );
    const tags = React.useMemo(
        () =>
            Array.from(
                new Set(availableTiles.flatMap((tile) => tile.service.tags))
            ).sort((a, b) => a.localeCompare(b)),
        [availableTiles]
    );
    const filteredTiles = React.useMemo(
        () =>
            selectedTag === "all"
                ? availableTiles
                : availableTiles.filter((tile) =>
                      tile.service.tags.includes(selectedTag)
                  ),
        [availableTiles, selectedTag]
    );
    const enabledTiles = React.useMemo(
        () =>
            filteredTiles.filter((tile) =>
                isServiceEnabledForTarget({
                    availableItem: tile.availableItem,
                    computeProjectId,
                    personOid: auth.oid,
                })
            ),
        [auth.oid, computeProjectId, filteredTiles]
    );
    const requestableTiles = React.useMemo(
        () =>
            filteredTiles.filter(
                (tile) =>
                    !isServiceEnabledForTarget({
                        availableItem: tile.availableItem,
                        computeProjectId,
                        personOid: auth.oid,
                    }) && hasServiceCatalogAction(tile.service, "ENABLE")
            ),
        [auth.oid, computeProjectId, filteredTiles]
    );

    return {
        enabledTiles,
        hasError: servicesIsError || availableIsError || requestsIsError,
        isPending: servicesIsPending || availableIsPending || requestsIsPending,
        requestableTiles,
        tags,
    };
}
