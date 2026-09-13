import React from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
} from "@mui/material";

import useAuth from "../../../../../../../hooks/useAuth.ts";
import type {
    AddPublicationErrors,
    AddPublicationFormState,
} from "../../types.ts";
import {
    buildSubmissionPayload,
    createInitialState,
    validateForm,
} from "../../utils.ts";
import BibtexSection from "./BibtexSection.tsx";
import DOISection from "./DOISection.tsx";
import StructuredPublicationFields from "./StructuredPublicationFields.tsx";
import SourceSection from "./SourceSection.tsx";
import type { AddPublicationDialogProps } from "./types.ts";

export default function AddPublicationDialog({
    open,
    loading,
    defaultOrganization,
    onClose,
    onSubmit,
}: AddPublicationDialogProps): React.ReactElement {
    const auth = useAuth();
    const currentYear = String(new Date().getFullYear());
    const [state, setState] = React.useState<AddPublicationFormState>(
        createInitialState({
            currentYear,
            defaultOrganization,
            currentUser: auth.person ?? undefined,
        })
    );
    const [errors, setErrors] = React.useState<AddPublicationErrors>({});

    const isStructuredForm =
        state.source === "bachelor" ||
        state.source === "master" ||
        state.source === "phd" ||
        state.source === "other";

    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const nextErrors = validateForm(state);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        try {
            await onSubmit(buildSubmissionPayload(state));
            onClose();
        } catch {
            // The parent renders the API error.
        }
    }

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
            <DialogTitle>Add publication</DialogTitle>
            <Stack component="form" onSubmit={(event) => void submit(event)}>
                <DialogContent dividers>
                    <Stack spacing={3}>
                        <SourceSection
                            source={state.source}
                            onChange={(source) =>
                                setState((current) => ({
                                    ...current,
                                    source,
                                }))
                            }
                        />

                        {state.source === "doi" ? (
                            <DOISection
                                doi={state.doi}
                                error={errors.doi}
                                onChange={(value) =>
                                    setState((current) => ({
                                        ...current,
                                        doi: value,
                                    }))
                                }
                            />
                        ) : null}

                        {state.source === "bibtex" ? (
                            <BibtexSection
                                bibtex={state.bibtex}
                                abstract={state.abstract}
                                error={errors.bibtex}
                                onBibtexChange={(value) =>
                                    setState((current) => ({
                                        ...current,
                                        bibtex: value,
                                    }))
                                }
                                onAbstractChange={(value) =>
                                    setState((current) => ({
                                        ...current,
                                        abstract: value,
                                    }))
                                }
                            />
                        ) : null}

                        {isStructuredForm ? (
                            <StructuredPublicationFields
                                state={state}
                                errors={errors}
                                onStateChange={setState}
                            />
                        ) : null}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                    >
                        Add publication
                    </Button>
                </DialogActions>
            </Stack>
        </Dialog>
    );
}
