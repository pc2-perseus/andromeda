import React from "react";
import { Box, Typography, Alert } from "@mui/material";
import { useSearchParams } from "react-router-dom";

import ProviderList from "./ProviderList";
import useLinkedProvidersQuery from "../../hooks/useLinkedProvidersQuery.ts";
import useLoginOptionsQuery from "../../../login/hooks/useLoginOptionsQuery.ts";
import useLinkedLoginOptions from "../../hooks/useLinkedLoginOptions.ts";

export default function AccountLinking(): React.ReactElement {
    const [searchParams, setSearchParams] = useSearchParams();
    const [message, setMessage] = React.useState<{
        severity: "success" | "error" | "info";
        text: string;
    } | null>(() => {
        const linkError = searchParams.get("link_error");
        if (linkError === "cancelled") {
            return {
                severity: "info",
                text: "Linking was cancelled.",
            };
        }
        if (linkError) {
            return {
                severity: "error",
                text: "The login could not be linked. It may already be linked to another account. Please contact support if the problem persists.",
            };
        }
        if (searchParams.get("link_status") === "success") {
            return {
                severity: "success",
                text: "Your identity was linked successfully.",
            };
        }
        return null;
    });
    const linkStatus = searchParams.get("link_status");
    const linkError = searchParams.get("link_error");

    const {
        data: linkedProviders,
        isPending: isLinkedProvidersPending,
        isError: isLinkedProvidersError,
        refetch,
    } = useLinkedProvidersQuery();
    const {
        data: loginOptions,
        isPending: isLoginOptionsPending,
        isError: isLoginOptionsError,
    } = useLoginOptionsQuery();

    const linkedLoginOptions = useLinkedLoginOptions({
        linked: linkedProviders || [],
        options: loginOptions || [],
    });

    React.useEffect(() => {
        if (!linkError && linkStatus === "success") {
            void refetch();
        }

        if (linkError || linkStatus === "success") {
            const updatedSearchParams = new URLSearchParams(searchParams);
            updatedSearchParams.delete("link_status");
            updatedSearchParams.delete("link_error");
            setSearchParams(updatedSearchParams, { replace: true });
        }
    }, [linkError, linkStatus, refetch, searchParams, setSearchParams]);

    if (isLinkedProvidersPending || isLoginOptionsPending) {
        return <></>;
    }

    if (isLoginOptionsError || isLinkedProvidersError) {
        return (
            <Alert severity="error">
                There was an error loading your account links
            </Alert>
        );
    }

    return (
        <Box>
            <Typography variant="h4">Account Linking</Typography>

            <Typography sx={{ mb: 2 }}>
                Link multiple login providers to your account.
            </Typography>

            {message && (
                <Alert severity={message.severity}>{message.text}</Alert>
            )}

            <ProviderList
                providers={linkedLoginOptions}
                setMessage={setMessage}
            />
        </Box>
    );
}
