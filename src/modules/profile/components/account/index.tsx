import React from "react";
import { useIsMutating } from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    TextField,
    Typography,
} from "@mui/material";

import useAuth from "../../../../hooks/useAuth.ts";
import useConfig from "../../../../hooks/useConfig.ts";
import getModuleConfig from "../../../../fundamental/getModuleConfig.ts";
import useAccountRequestQuery from "../../hooks/useAccountRequestQuery.ts";
import useSubmitAccountRequestMutation, {
    submitAccountRequestMutationKey,
} from "../../hooks/useSubmitAccountRequestMutation.ts";
import type { ProfileConfiguration } from "../../types/ProfileConfiguration.ts";
import { APIError } from "../../../../api/APIError.ts";
import RequestAccountDialog from "./RequestAccountDialog.tsx";

function submissionErrorMessage(error: Error | null): string | null {
    if (error === null) return null;

    if (error instanceof APIError) {
        switch (error.code) {
            case 400:
                return "Your request could not be submitted. Please check your profile details, including your email, affiliation, and nationalities. You may no longer be eligible to request an account.";
            case 403:
                return "Account requests may be disabled or you may no longer have access to this feature.";
            case 409:
                return "An account request already exists. Close this dialog to view the current status. If it cannot be loaded, please reload the page.";
            case 401:
                return "Your session may have expired. Please sign in again before retrying.";
        }
    }

    return "There was an error submitting your account request. Please try again.";
}

export default function Account(): React.ReactElement {
    const { person } = useAuth();
    const config = useConfig();
    const moduleConfig = getModuleConfig(config, "profile") as
        Partial<ProfileConfiguration> | undefined;
    const profileConfig: ProfileConfiguration = {
        account_requests_enabled:
            moduleConfig?.account_requests_enabled === true,
        account_requests_terms_of_service:
            moduleConfig?.account_requests_terms_of_service ?? "",
        account_requests_privacy_policy:
            moduleConfig?.account_requests_privacy_policy ?? "",
    };
    const hasPrivacyPolicy =
        profileConfig.account_requests_privacy_policy.trim().length > 0;
    const requestsEnabled =
        profileConfig.account_requests_enabled && person?.username === null;
    const requestQuery = useAccountRequestQuery({ enabled: requestsEnabled });
    const submitMutation = useSubmitAccountRequestMutation();
    const isSubmitting =
        useIsMutating({ mutationKey: submitAccountRequestMutationKey }) > 0;
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const submissionInFlight = React.useRef(false);
    const requestExists =
        (requestQuery.isSuccess && requestQuery.data.status !== null) ||
        (submitMutation.error instanceof APIError &&
            submitMutation.error.code === 409);

    async function handleSubmit(
        tosConfirmation: boolean,
        privacyPolicyConfirmation: boolean
    ) {
        if (
            !tosConfirmation ||
            (hasPrivacyPolicy && !privacyPolicyConfirmation) ||
            !requestsEnabled ||
            !requestQuery.isSuccess ||
            requestExists ||
            isSubmitting ||
            submissionInFlight.current
        ) {
            return;
        }

        submissionInFlight.current = true;
        try {
            await submitMutation.mutateAsync({
                tos_confirmation: tosConfirmation,
                privacy_policy_confirmation: privacyPolicyConfirmation,
            });
            setDialogOpen(false);
        } catch {
            // The dialog displays the mutation error and preserves consent.
        } finally {
            submissionInFlight.current = false;
        }
    }

    function renderContent(): React.ReactNode {
        if (person === null) {
            return <CircularProgress />;
        }

        if (person.username !== null) {
            return (
                <TextField
                    label="Username"
                    value={person.username}
                    disabled
                    fullWidth
                    slotProps={{ inputLabel: { shrink: true } }}
                />
            );
        }

        if (!requestsEnabled) {
            return <Typography>No account username is assigned.</Typography>;
        }

        if (requestQuery.isPending) {
            return <CircularProgress />;
        }

        if (requestQuery.isError) {
            return (
                <Alert severity="error">
                    There was an error loading your account request status.
                </Alert>
            );
        }

        switch (requestQuery.data.status) {
            case null:
                return (
                    <Button
                        variant="contained"
                        disabled={isSubmitting || requestExists}
                        onClick={() => {
                            submitMutation.reset();
                            setDialogOpen(true);
                        }}
                    >
                        Request account
                    </Button>
                );
            case "OPEN":
                return (
                    <Alert severity="info">
                        Your account request has been received and will be
                        processed soon.
                    </Alert>
                );
            case "APPROVED":
                return (
                    <Alert severity="success">
                        Your account request was successful. Your account will
                        be ready to use soon.
                    </Alert>
                );
            case "DENIED":
                return (
                    <Alert severity="warning">
                        Your account request was not approved. Please contact
                        your support team if you have questions.
                    </Alert>
                );
        }
    }

    return (
        <>
            <Typography variant="h4">Account</Typography>
            <Box>{renderContent()}</Box>
            {dialogOpen && requestsEnabled && (
                <RequestAccountDialog
                    key={`${profileConfig.account_requests_terms_of_service}\u0000${profileConfig.account_requests_privacy_policy}`}
                    open
                    termsOfService={
                        profileConfig.account_requests_terms_of_service
                    }
                    privacyPolicy={
                        profileConfig.account_requests_privacy_policy
                    }
                    isPending={isSubmitting}
                    error={submissionErrorMessage(submitMutation.error)}
                    submitDisabled={requestExists || !requestQuery.isSuccess}
                    onClose={() => {
                        if (!submissionInFlight.current) setDialogOpen(false);
                    }}
                    onSubmit={(tosConfirmed, privacyPolicyConfirmed) =>
                        void handleSubmit(tosConfirmed, privacyPolicyConfirmed)
                    }
                />
            )}
        </>
    );
}
