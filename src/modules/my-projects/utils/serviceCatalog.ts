import type {
    ServiceCatalogAction,
    ServiceCatalogActionType,
    ServiceCatalogAvailableItem,
    ServiceCatalogItem,
    ServiceCatalogPermission,
    ServiceCatalogRequest,
} from "../types/serviceCatalog.ts";

export function getServiceCatalogAction(
    service: ServiceCatalogItem,
    actionType: ServiceCatalogActionType
): ServiceCatalogAction | null {
    return (
        service.available_actions?.find(
            (action) => action.action_type === actionType
        ) ?? null
    );
}

export function hasServiceCatalogAction(
    service: ServiceCatalogItem,
    actionType: ServiceCatalogActionType
): boolean {
    return getServiceCatalogAction(service, actionType) !== null;
}

export function serviceCatalogTerms(
    service: ServiceCatalogItem,
    permissions: ServiceCatalogPermission[] = service.required_permissions ?? []
): string[] {
    return permissions
        .map((permission) => service.required_permissions_terms?.[permission])
        .filter((terms): terms is string => Boolean(terms?.trim()));
}

export function serviceRequiresHpcCenterPermission(
    service: ServiceCatalogItem
): boolean {
    return service.required_permissions?.includes("HPC_CENTER") ?? false;
}

export function serviceCanBeEnabledByPiPc(
    service: ServiceCatalogItem
): boolean {
    const requiredPermissions = service.required_permissions ?? [];

    return (
        requiredPermissions.length === 0 ||
        requiredPermissions.every((permission) => permission === "PI_PC")
    );
}

export function hasEnabledTargets(item: ServiceCatalogAvailableItem): boolean {
    return Object.values(item.enabled_for ?? {}).some(
        (target) => target === true || target.length > 0
    );
}

export function hasEmptyEnabledFor(item: ServiceCatalogAvailableItem): boolean {
    return Object.keys(item.enabled_for ?? {}).length === 0;
}

export function isServiceEnabledForTarget({
    availableItem,
    computeProjectId,
    personOid,
}: {
    availableItem: ServiceCatalogAvailableItem;
    computeProjectId: string;
    personOid: string | null;
}): boolean {
    const enabledFor = availableItem.enabled_for?.[computeProjectId];

    if (enabledFor === true) {
        return true;
    }

    return personOid !== null && Array.isArray(enabledFor)
        ? enabledFor.includes(personOid)
        : false;
}

export function getServiceCatalogActionUrl(
    action: ServiceCatalogAction | null
): string | null {
    if (!action) return null;

    if (typeof action.data === "string") {
        return action.data;
    }

    if (
        action.data !== null &&
        typeof action.data === "object" &&
        "url" in action.data &&
        typeof action.data.url === "string"
    ) {
        return action.data.url;
    }

    return null;
}

export function renderServiceCatalogActionUrl({
    url,
    projectOid,
    computeProjectId,
    username,
}: {
    url: string;
    projectOid: string;
    computeProjectId: string;
    username: string | null;
}): string {
    return url
        .replaceAll("{{project_oid}}", encodeURIComponent(projectOid))
        .replaceAll(
            "{{compute_project_id}}",
            encodeURIComponent(computeProjectId)
        )
        .replaceAll("{{username}}", encodeURIComponent(username ?? ""));
}

export function serviceCatalogRequestStates(
    request: ServiceCatalogRequest
): string[] {
    return request.current_states ?? [];
}

export function isOpenServiceCatalogRequest(
    request: ServiceCatalogRequest
): boolean {
    const stateText = serviceCatalogRequestStates(request)
        .join(" ")
        .toLowerCase();

    return ![
        "approved",
        "rejected",
        "denied",
        "enabled",
        "disabled",
        "closed",
        "completed",
        "done",
        "cancelled",
        "canceled",
    ].some((state) => stateText.includes(state));
}

export function isServiceCatalogRequestForTarget({
    request,
    computeProjectId,
    personOid,
}: {
    request: ServiceCatalogRequest;
    computeProjectId: string;
    personOid: string | null;
}): boolean {
    if (request.compute_project_id !== computeProjectId) {
        return false;
    }

    if (personOid === null) {
        return request.person_oid === null;
    }

    return request.person_oid === personOid || request.person_oid === null;
}

export function requiresHpcDecision(request: ServiceCatalogRequest): boolean {
    return serviceCatalogRequestStates(request)
        .join(" ")
        .toLowerCase()
        .includes("hpc");
}

export function requiresPiPcDecision(request: ServiceCatalogRequest): boolean {
    const stateText = serviceCatalogRequestStates(request)
        .join(" ")
        .toLowerCase();

    return (
        stateText.includes("pi") ||
        stateText.includes("pc") ||
        !requiresHpcDecision(request)
    );
}
