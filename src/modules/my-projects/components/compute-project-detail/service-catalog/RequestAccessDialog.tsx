import React from "react";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Stack,
    Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";

import useAuth from "../../../../../hooks/useAuth.ts";
import parseMarkdown from "../../../../../utils/parseMarkdown.ts";
import useCreateServiceCatalogRequestMutation from "../../../hooks/useCreateServiceCatalogRequestMutation.ts";
import type { ServiceTile } from "../../../types/serviceCatalog.ts";
import { serviceCatalogTerms } from "../../../utils/serviceCatalog.ts";
import AutoHideSnackbar from "../../project-manager/user-management/AutoHideSnackbar.tsx";

export default function RequestAccessDialog({
    projectOid,
    tile,
    onClose,
}: {
    projectOid: string;
    tile: ServiceTile | null;
    onClose: () => void;
}): React.ReactElement {
    const { computeProjectId = "" }: { computeProjectId?: string } =
        useParams();
    const auth = useAuth();
    const {
        isError: createRequestIsError,
        isPending: createRequestIsPending,
        isSuccess: createRequestIsSuccess,
        mutateAsync: createRequest,
    } = useCreateServiceCatalogRequestMutation(projectOid);
    const [acceptedTermsFor, setAcceptedTermsFor] = React.useState<
        string | null
    >(null);
    const terms = tile ? serviceCatalogTerms(tile.service) : [];
    const serviceKey = tile ? (tile.service._id ?? tile.service.name) : null;
    const acceptedTerms =
        serviceKey !== null && acceptedTermsFor === serviceKey;
    const termsAccepted = terms.length === 0 || acceptedTerms;

    function close() {
        setAcceptedTermsFor(null);
        onClose();
    }

    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!tile?.service._id || !termsAccepted || tile.pendingRequest) {
            return;
        }

        try {
            await createRequest({
                project_oid: projectOid,
                compute_project_id: computeProjectId,
                service_catalog_item_oid: tile.service._id,
                person_oid: auth.oid,
            });
            close();
        } catch {
            // The mutation state renders the error snackbar.
        }
    }

    return (
        <>
            {createRequestIsSuccess ? (
                <AutoHideSnackbar severity="success">
                    Service access request was submitted.
                </AutoHideSnackbar>
            ) : null}
            {createRequestIsError ? (
                <AutoHideSnackbar severity="error">
                    The service access request could not be submitted.
                </AutoHideSnackbar>
            ) : null}
            <Dialog
                open={tile !== null}
                onClose={close}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>
                    {tile
                        ? `Request access to ${tile.service.name}`
                        : "Request access"}
                </DialogTitle>
                <Stack
                    component="form"
                    onSubmit={(event) => void submit(event)}
                >
                    <DialogContent dividers>
                        <Stack spacing={2}>
                            {tile ? (
                                <Typography color="text.secondary">
                                    {tile.service.description}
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
                                                    setAcceptedTermsFor(
                                                        event.target.checked
                                                            ? serviceKey
                                                            : null
                                                    )
                                                }
                                            />
                                        }
                                        label="I have read and accepted the terms and conditions"
                                    />
                                </Stack>
                            ) : null}
                            {tile?.pendingRequest ? (
                                <Alert severity="info">
                                    You already have an open request for this
                                    service.
                                </Alert>
                            ) : null}
                        </Stack>
                    </DialogContent>
                    <DialogActions>
                        <Button
                            onClick={close}
                            disabled={createRequestIsPending}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={
                                createRequestIsPending ||
                                !termsAccepted ||
                                tile?.pendingRequest
                            }
                        >
                            Request access
                        </Button>
                    </DialogActions>
                </Stack>
            </Dialog>
        </>
    );
}
