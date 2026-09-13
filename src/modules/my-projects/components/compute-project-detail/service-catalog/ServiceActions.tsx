import React from "react";
import { Button, Stack, Tooltip, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import useAuth from "../../../../../hooks/useAuth.ts";
import useServiceCatalogActionLabel from "../../../hooks/useServiceCatalogActionLabel.ts";
import type { ServiceCatalogItem } from "../../../types/serviceCatalog.ts";
import {
    getServiceCatalogActionUrl,
    renderServiceCatalogActionUrl,
} from "../../../utils/serviceCatalog.ts";

function ServiceActionButton({
    action,
    projectOid,
    computeProjectId,
    username,
}: {
    action: ServiceCatalogItem["available_actions"][number];
    projectOid: string;
    computeProjectId: string;
    username: string | null;
}): React.ReactElement {
    const actionLabel = useServiceCatalogActionLabel(action);
    const rawUrl = getServiceCatalogActionUrl(action);
    const url = rawUrl
        ? renderServiceCatalogActionUrl({
              url: rawUrl,
              projectOid,
              computeProjectId,
              username,
          })
        : null;

    return (
        <Tooltip key={action.action_type} title={action.description}>
            <span>
                <Button
                    size="small"
                    variant="contained"
                    startIcon={<OpenInNewIcon />}
                    disabled={!url}
                    onClick={() => {
                        if (url) {
                            window.open(url, "_blank", "noopener,noreferrer");
                        }
                    }}
                >
                    {actionLabel}
                </Button>
            </span>
        </Tooltip>
    );
}

export default function ServiceActions({
    service,
    projectOid,
    computeProjectId,
}: {
    service: ServiceCatalogItem;
    projectOid: string;
    computeProjectId: string;
}): React.ReactElement {
    const { username } = useAuth();
    const actions = service.available_actions.filter(
        (action) =>
            action.action_type !== "ENABLE" && action.action_type !== "DISABLE"
    );

    if (actions.length === 0) {
        return (
            <Typography color="text.secondary" variant="body2">
                No actions are available for this service.
            </Typography>
        );
    }

    return (
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            {actions.map((action) => (
                <ServiceActionButton
                    key={action.action_type}
                    action={action}
                    projectOid={projectOid}
                    computeProjectId={computeProjectId}
                    username={username}
                />
            ))}
        </Stack>
    );
}
