import React from "react";
import { Stack } from "@mui/material";

import getModuleConfig from "../../../../../fundamental/getModuleConfig.ts";
import useConfig from "../../../../../hooks/useConfig.ts";
import type { ModuleConfig } from "../../../../../types/ModuleConfig.ts";
import type { MyProject } from "../../../types/project.ts";
import InvitesTable from "./invites";
import UsersTable from "./users";

export default function UserManagement({
    project,
}: {
    project: MyProject;
}): React.ReactElement {
    const config = useConfig();
    const moduleConfig = getModuleConfig(config, "my-projects") as
        ModuleConfig | undefined;
    const readOnly =
        project.project_type === null ||
        !moduleConfig?.user_management_project_types?.includes(
            project.project_type
        );

    return (
        <Stack spacing={2}>
            <UsersTable project={project} readOnly={readOnly} />
            <InvitesTable project={project} readOnly={readOnly} />
        </Stack>
    );
}
