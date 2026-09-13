import React from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Alert,
    Button,
    Divider,
    Skeleton,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import useServiceCatalogAvailableItemsQuery from "../../../hooks/useServiceCatalogAvailableItemsQuery.ts";
import useServiceCatalogItemsQuery from "../../../hooks/useServiceCatalogItemsQuery.ts";
import useUsersQuery from "../../../hooks/useUsersQuery.ts";
import type { ServiceCatalogItem } from "../../../types/serviceCatalog.ts";
import {
    hasEmptyEnabledFor,
    hasServiceCatalogAction,
} from "../../../utils/serviceCatalog.ts";
import EnabledFor from "./EnabledFor.tsx";
import StateChip from "./StateChip.tsx";

export default function EnabledServices({
    projectOid,
    onEnable,
}: {
    projectOid: string;
    onEnable: (service: ServiceCatalogItem) => void;
}): React.ReactElement {
    const {
        data: availableItems = [],
        isPending: availableIsPending,
        isError: availableIsError,
    } = useServiceCatalogAvailableItemsQuery(projectOid);
    const {
        data: services = [],
        isPending: servicesIsPending,
        isError: servicesIsError,
    } = useServiceCatalogItemsQuery();
    const {
        data: users = [],
        isPending: usersIsPending,
        isError: usersIsError,
    } = useUsersQuery(projectOid);
    const servicesById = React.useMemo(
        () =>
            new Map(
                services
                    .filter((service) => service._id)
                    .map((service) => [service._id as string, service])
            ),
        [services]
    );
    const usersById = React.useMemo(
        () => new Map(users.map((user) => [user.person_id, user])),
        [users]
    );
    const enabledItems = React.useMemo(
        () => availableItems.filter((item) => !hasEmptyEnabledFor(item)),
        [availableItems]
    );
    const hasError = availableIsError || servicesIsError || usersIsError;
    const loading = availableIsPending || servicesIsPending || usersIsPending;

    return (
        <Stack spacing={1}>
            <Typography variant="h6" component="h2">
                Enabled services
            </Typography>
            {hasError ? (
                <Alert severity="error">
                    There was an error loading enabled services.
                </Alert>
            ) : null}
            {loading ? (
                <Stack spacing={1}>
                    {[0, 1, 2].map((item) => (
                        <Skeleton
                            key={item}
                            variant="rounded"
                            height={56}
                            sx={{ borderRadius: 1 }}
                        />
                    ))}
                </Stack>
            ) : enabledItems.length === 0 ? (
                <Alert severity="info">
                    No services are currently enabled.
                </Alert>
            ) : (
                <Stack>
                    {enabledItems.map((availableItem) => {
                        const service = servicesById.get(
                            availableItem.service_catalog_item_oid
                        );

                        if (!service) {
                            return null;
                        }

                        return (
                            <Accordion
                                key={
                                    availableItem._id ??
                                    availableItem.service_catalog_item_oid
                                }
                                disableGutters
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                >
                                    <Stack
                                        direction={{ xs: "column", sm: "row" }}
                                        spacing={1}
                                        sx={{
                                            alignItems: {
                                                xs: "flex-start",
                                                sm: "center",
                                            },
                                            width: "100%",
                                        }}
                                    >
                                        <Typography sx={{ flex: 1 }}>
                                            {service.name}
                                        </Typography>
                                        <StateChip
                                            status={availableItem.status}
                                        />
                                    </Stack>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Stack spacing={2}>
                                        <Typography color="text.secondary">
                                            {service.description}
                                        </Typography>
                                        <Divider />
                                        <Stack spacing={1}>
                                            <Typography variant="subtitle2">
                                                Enabled for
                                            </Typography>
                                            <EnabledFor
                                                availableItem={availableItem}
                                                usersById={usersById}
                                            />
                                        </Stack>
                                        <Stack direction="row" spacing={1}>
                                            {hasServiceCatalogAction(
                                                service,
                                                "ENABLE"
                                            ) ? (
                                                <Button
                                                    size="small"
                                                    variant="outlined"
                                                    startIcon={<AddIcon />}
                                                    onClick={() =>
                                                        onEnable(service)
                                                    }
                                                >
                                                    Enable for more users
                                                </Button>
                                            ) : null}
                                            {hasServiceCatalogAction(
                                                service,
                                                "DISABLE"
                                            ) ? (
                                                <Tooltip title="The service catalog API does not expose a disable endpoint.">
                                                    <span>
                                                        <Button
                                                            size="small"
                                                            color="error"
                                                            variant="outlined"
                                                            disabled
                                                        >
                                                            Disable
                                                        </Button>
                                                    </span>
                                                </Tooltip>
                                            ) : null}
                                        </Stack>
                                    </Stack>
                                </AccordionDetails>
                            </Accordion>
                        );
                    })}
                </Stack>
            )}
        </Stack>
    );
}
