import React from "react";
import {
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";

import { APIError } from "../../../../../api/APIError.ts";
import parseMarkdown from "../../../../../utils/parseMarkdown.ts";
import useCreateServiceCatalogRequestMutation from "../../../hooks/useCreateServiceCatalogRequestMutation.ts";
import useServiceCatalogAvailableItemsQuery from "../../../hooks/useServiceCatalogAvailableItemsQuery.ts";
import useServiceCatalogPiPcRequestsQuery from "../../../hooks/useServiceCatalogPiPcRequestsQuery.ts";
import useUsersQuery from "../../../hooks/useUsersQuery.ts";
import type { MyProject } from "../../../types/project.ts";
import type {
    ServiceCatalogItem,
    ServiceCatalogRequestPayload,
} from "../../../types/serviceCatalog.ts";
import {
    isOpenServiceCatalogRequest,
    isServiceCatalogRequestForTarget,
    isServiceEnabledForTarget,
    serviceCatalogTerms,
    serviceRequiresHpcCenterPermission,
} from "../../../utils/serviceCatalog.ts";
import AutoHideSnackbar from "../user-management/AutoHideSnackbar.tsx";
import ServiceTargetSelector from "./ServiceTargetSelector.tsx";
import type { EnableTargetMode, ServiceTargetBlockReasons } from "./types.ts";

export default function EnableServiceDialog({
    open,
    project,
    service,
    onClose,
}: {
    open: boolean;
    project: MyProject;
    service: ServiceCatalogItem | null;
    onClose: () => void;
}): React.ReactElement {
    const projectOid = project._id as string;
    const [acceptedTerms, setAcceptedTerms] = React.useState(false);
    const [selectedComputeProjectIds, setSelectedComputeProjectIds] =
        React.useState<string[]>([]);
    const [targetModes, setTargetModes] = React.useState<
        Record<string, EnableTargetMode>
    >({});
    const [selectedUsersByComputeProject, setSelectedUsersByComputeProject] =
        React.useState<Record<string, string[]>>({});
    const [createRequestErrorMessage, setCreateRequestErrorMessage] =
        React.useState<string | null>(null);
    const { data: users = [], isPending: usersIsPending } =
        useUsersQuery(projectOid);
    const {
        isError: createRequestIsError,
        isPending: createRequestIsPending,
        isSuccess: createRequestIsSuccess,
        mutateAsync: createRequest,
    } = useCreateServiceCatalogRequestMutation(projectOid);
    const { data: availableItems = [] } =
        useServiceCatalogAvailableItemsQuery(projectOid);
    const { data: requests = [] } =
        useServiceCatalogPiPcRequestsQuery(projectOid);

    const terms = service ? serviceCatalogTerms(service) : [];
    const termsAccepted = terms.length === 0 || acceptedTerms;
    const selectedAvailableItem = React.useMemo(
        () =>
            service?._id
                ? availableItems.find(
                      (item) => item.service_catalog_item_oid === service._id
                  )
                : undefined,
        [availableItems, service?._id]
    );
    const openRequestsForService = React.useMemo(
        () =>
            service?._id
                ? requests.filter(
                      (request) =>
                          request.service_catalog_item_oid === service._id &&
                          isOpenServiceCatalogRequest(request)
                  )
                : [],
        [requests, service?._id]
    );
    const targetBlockReasons = React.useMemo<ServiceTargetBlockReasons>(() => {
        const allUsersByComputeProject: Record<string, string | undefined> = {};
        const usersByComputeProject: Record<
            string,
            Record<string, string | undefined>
        > = {};

        for (const computeProject of project.compute_projects) {
            const computeProjectId = computeProject.compute_project_id;
            const projectUsers = users.filter((user) =>
                user.compute_project_ids.includes(computeProjectId)
            );
            const hasAllUsersAccess =
                selectedAvailableItem?.enabled_for?.[computeProjectId] === true;
            const hasAllUsersRequest = openRequestsForService.some((request) =>
                isServiceCatalogRequestForTarget({
                    request,
                    computeProjectId,
                    personOid: null,
                })
            );

            usersByComputeProject[computeProjectId] = {};

            for (const user of projectUsers) {
                const hasUserAccess = selectedAvailableItem
                    ? isServiceEnabledForTarget({
                          availableItem: selectedAvailableItem,
                          computeProjectId,
                          personOid: user.person_id,
                      })
                    : false;
                const hasUserRequest = openRequestsForService.some((request) =>
                    isServiceCatalogRequestForTarget({
                        request,
                        computeProjectId,
                        personOid: user.person_id,
                    })
                );

                if (hasUserAccess) {
                    usersByComputeProject[computeProjectId][user.person_id] =
                        "already has access";
                } else if (hasUserRequest) {
                    usersByComputeProject[computeProjectId][user.person_id] =
                        "request already pending";
                }
            }

            if (hasAllUsersAccess) {
                allUsersByComputeProject[computeProjectId] = "already enabled";
            } else if (hasAllUsersRequest) {
                allUsersByComputeProject[computeProjectId] =
                    "request already pending";
            }
        }

        return {
            allUsersByComputeProject,
            usersByComputeProject,
        };
    }, [
        openRequestsForService,
        project.compute_projects,
        selectedAvailableItem,
        users,
    ]);

    const payloads = React.useMemo<ServiceCatalogRequestPayload[]>(() => {
        const serviceCatalogItemOid = service?._id;
        if (!serviceCatalogItemOid) return [];

        return selectedComputeProjectIds.flatMap<ServiceCatalogRequestPayload>(
            (computeProjectId) => {
                const targetMode = targetModes[computeProjectId] ?? "all";

                if (targetMode === "all") {
                    if (
                        targetBlockReasons.allUsersByComputeProject[
                            computeProjectId
                        ]
                    ) {
                        return [];
                    }

                    return [
                        {
                            project_oid: projectOid,
                            compute_project_id: computeProjectId,
                            service_catalog_item_oid: serviceCatalogItemOid,
                            person_oid: null,
                        },
                    ];
                }

                return (selectedUsersByComputeProject[computeProjectId] ?? [])
                    .filter(
                        (personOid) =>
                            !targetBlockReasons.usersByComputeProject[
                                computeProjectId
                            ]?.[personOid]
                    )
                    .map((personOid) => ({
                        project_oid: projectOid,
                        compute_project_id: computeProjectId,
                        service_catalog_item_oid: serviceCatalogItemOid,
                        person_oid: personOid,
                    }));
            }
        );
    }, [
        projectOid,
        selectedComputeProjectIds,
        selectedUsersByComputeProject,
        service,
        targetBlockReasons,
        targetModes,
    ]);
    const loading = usersIsPending || createRequestIsPending;

    function close() {
        if (!loading) {
            setCreateRequestErrorMessage(null);
            onClose();
        }
    }

    function toggleComputeProject(computeProjectId: string) {
        setSelectedComputeProjectIds((current) =>
            current.includes(computeProjectId)
                ? current.filter((value) => value !== computeProjectId)
                : [...current, computeProjectId]
        );
    }

    function setTargetMode(computeProjectId: string, mode: EnableTargetMode) {
        setTargetModes((current) => ({
            ...current,
            [computeProjectId]: mode,
        }));
    }

    function toggleUser(computeProjectId: string, personOid: string) {
        setSelectedUsersByComputeProject((current) => {
            const selectedUsers = current[computeProjectId] ?? [];

            return {
                ...current,
                [computeProjectId]: selectedUsers.includes(personOid)
                    ? selectedUsers.filter((value) => value !== personOid)
                    : [...selectedUsers, personOid],
            };
        });
    }

    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!service || !termsAccepted || payloads.length === 0) {
            return;
        }

        setCreateRequestErrorMessage(null);

        try {
            await Promise.all(
                payloads.map((payload) => createRequest(payload))
            );
            onClose();
        } catch (error) {
            setCreateRequestErrorMessage(
                error instanceof APIError && error.code === 409
                    ? "A request for these users has already been made"
                    : "The service catalog request could not be submitted."
            );
        }
    }

    return (
        <>
            {createRequestIsSuccess ? (
                <AutoHideSnackbar severity="success">
                    Service catalog request was submitted.
                </AutoHideSnackbar>
            ) : null}
            {createRequestIsError ? (
                <AutoHideSnackbar severity="error">
                    {createRequestErrorMessage ??
                        "The service catalog request could not be submitted."}
                </AutoHideSnackbar>
            ) : null}
            <Dialog open={open} onClose={close} fullWidth maxWidth="md">
                <DialogTitle>
                    {service
                        ? `${serviceRequiresHpcCenterPermission(service) ? "Request" : "Enable"} ${service.name}`
                        : "Enable service"}
                </DialogTitle>
                <Stack
                    component="form"
                    onSubmit={(event) => void submit(event)}
                >
                    <DialogContent dividers>
                        <Stack spacing={2.5}>
                            {service ? (
                                <Typography color="text.secondary">
                                    {service.description}
                                </Typography>
                            ) : null}

                            {terms.length > 0 ? (
                                <Stack spacing={1}>
                                    <Typography variant="subtitle2">
                                        Terms and conditions
                                    </Typography>
                                    <Box
                                        sx={{
                                            border: 1,
                                            borderColor: "divider",
                                            borderRadius: 1,
                                            maxHeight: 220,
                                            overflow: "auto",
                                            p: 2,
                                        }}
                                    >
                                        <Stack spacing={2}>
                                            {terms.map((term, index) => (
                                                <Box key={index}>
                                                    {parseMarkdown(term)}
                                                </Box>
                                            ))}
                                        </Stack>
                                    </Box>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={acceptedTerms}
                                                onChange={(event) =>
                                                    setAcceptedTerms(
                                                        event.target.checked
                                                    )
                                                }
                                            />
                                        }
                                        label="I accept the terms and conditions"
                                    />
                                </Stack>
                            ) : null}

                            {usersIsPending ? (
                                <Stack spacing={1}>
                                    <Skeleton variant="text" width={160} />
                                    {[0, 1].map((item) => (
                                        <Skeleton
                                            key={item}
                                            variant="rounded"
                                            height={72}
                                            sx={{ borderRadius: 1 }}
                                        />
                                    ))}
                                </Stack>
                            ) : (
                                <ServiceTargetSelector
                                    project={project}
                                    users={users}
                                    selectedComputeProjectIds={
                                        selectedComputeProjectIds
                                    }
                                    targetModes={targetModes}
                                    selectedUsersByComputeProject={
                                        selectedUsersByComputeProject
                                    }
                                    targetBlockReasons={targetBlockReasons}
                                    onToggleComputeProject={
                                        toggleComputeProject
                                    }
                                    onTargetModeChange={setTargetMode}
                                    onToggleUser={toggleUser}
                                />
                            )}
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={close} disabled={loading}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={
                                loading ||
                                !termsAccepted ||
                                payloads.length === 0
                            }
                        >
                            {service &&
                            serviceRequiresHpcCenterPermission(service)
                                ? "Request"
                                : "Enable"}
                        </Button>
                    </DialogActions>
                </Stack>
            </Dialog>
        </>
    );
}
