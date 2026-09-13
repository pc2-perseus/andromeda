export type ServiceCatalogPermission = "PI_PC" | "HPC_CENTER";

export type ServiceCatalogActionType =
    "ENABLE" | "DISABLE" | "OPEN" | "CLUSTER_USAGE";

export type ServiceCatalogAvailableItemStatus =
    "OFFLINE" | "INITIALIZING" | "ONLINE";

export type ServiceCatalogAction = {
    action_type: ServiceCatalogActionType;
    description: string;
    data?: unknown;
};

export type ServiceCatalogItem = {
    _id: string | null;
    name: string;
    description: string;
    available_actions: ServiceCatalogAction[];
    tags: string[];
    icon: string | null;
    image_url: string | null;
    required_permissions: ServiceCatalogPermission[];
    required_permissions_terms: Partial<
        Record<ServiceCatalogPermission, string>
    >;
};

export type ServiceCatalogAvailableItem = {
    _id: string | null;
    project_oid: string;
    service_catalog_item_oid: string;
    enabled_for: Record<string, true | string[]>;
    status: ServiceCatalogAvailableItemStatus | null;
};

export type ServiceCatalogRequest = {
    _id: string | null;
    project_oid: string;
    compute_project_id: string;
    service_catalog_item_oid: string;
    person_oid: string | null;
    current_states: string[];
};

export type ServiceCatalogRequestPayload = {
    project_oid: string;
    compute_project_id: string;
    service_catalog_item_oid: string;
    person_oid?: string | null;
};

export type ServiceTile = {
    service: ServiceCatalogItem;
    availableItem: ServiceCatalogAvailableItem;
    pendingRequest: boolean;
};

export type ServiceCatalogRequestDecisionPayload = {
    service_catalog_request_oid: string;
    decision: boolean;
};
