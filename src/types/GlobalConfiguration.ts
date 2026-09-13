import type { ThemeOptions } from "@mui/material/styles";

export type GlobalConfiguration = {
    enabled_modules: string[];
    icon_lg: string | null;
    icon_sm: string | null;
    module_configurations: { [key: string]: object };
    theme: ThemeOptions;
};
