import type { ServiceCatalogRequest } from "../../../types/serviceCatalog.ts";

export type ServiceCatalogRequestRow = ServiceCatalogRequest & {
    service_name: string;
    requested_for_name: string;
};

export type EnableTargetMode = "all" | "users";

export type ServiceTargetBlockReasons = {
    allUsersByComputeProject: Record<string, string | undefined>;
    usersByComputeProject: Record<string, Record<string, string | undefined>>;
};
