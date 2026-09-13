import React from "react";
import { Chip, Stack, Typography } from "@mui/material";

import type { ProjectManagementUser } from "../../../types/project.ts";
import type { ServiceCatalogAvailableItem } from "../../../types/serviceCatalog.ts";
import { fullName } from "./utils.ts";

export default function EnabledFor({
    availableItem,
    usersById,
}: {
    availableItem: ServiceCatalogAvailableItem;
    usersById: Map<string, ProjectManagementUser>;
}): React.ReactElement {
    const entries = Object.entries(availableItem.enabled_for ?? {}).filter(
        ([, target]) => target === true || target.length > 0
    );

    if (entries.length === 0) {
        return (
            <Typography color="text.secondary">No active targets.</Typography>
        );
    }

    return (
        <Stack spacing={1}>
            {entries.map(([computeProjectId, target]) => (
                <Stack
                    key={computeProjectId}
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1}
                    sx={{ alignItems: { xs: "flex-start", sm: "center" } }}
                >
                    <Chip label={computeProjectId} size="small" />
                    {target === true ? (
                        <Typography variant="body2">All users</Typography>
                    ) : (
                        <Stack
                            direction="row"
                            spacing={0.75}
                            useFlexGap
                            sx={{ flexWrap: "wrap" }}
                        >
                            {target.map((personOid) => {
                                const user = usersById.get(personOid);

                                return (
                                    <Chip
                                        key={personOid}
                                        label={
                                            user ? fullName(user) : personOid
                                        }
                                        size="small"
                                        variant="outlined"
                                    />
                                );
                            })}
                        </Stack>
                    )}
                </Stack>
            ))}
        </Stack>
    );
}
