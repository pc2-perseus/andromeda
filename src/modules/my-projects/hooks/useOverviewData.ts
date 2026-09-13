import { useMemo } from "react";
import getModuleConfig from "../../../fundamental/getModuleConfig.ts";
import useConfig from "../../../hooks/useConfig.ts";
import type { ModuleConfig } from "../../../types/ModuleConfig.ts";
import {
    OverviewData,
    type OverviewData as OverviewDataType,
} from "../types/overviewData.ts";

export default function useOverviewData(): OverviewDataType {
    const config = useConfig();
    const moduleConfig = getModuleConfig(config, "my-projects") as
        ModuleConfig | undefined;

    return useMemo(() => {
        if (moduleConfig?.["overview-data"] === OverviewData.JOBS) {
            return OverviewData.JOBS;
        }

        return OverviewData.PRIORITIES;
    }, [moduleConfig]);
}
