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
    FormControl,
    FormControlLabel,
    FormHelperText,
    Typography,
} from "@mui/material";

type Props = {
    open: boolean;
    termsOfService: string;
    privacyPolicy: string;
    isPending: boolean;
    error: string | null;
    submitDisabled?: boolean;
    onClose: () => void;
    onSubmit: (
        tosConfirmation: boolean,
        privacyPolicyConfirmation: boolean
    ) => void;
};

export default function RequestAccountDialog({
    open,
    termsOfService,
    privacyPolicy,
    isPending,
    error,
    submitDisabled = false,
    onClose,
    onSubmit,
}: Props): React.ReactElement {
    const [tosConfirmed, setTosConfirmed] = React.useState(false);
    const [privacyPolicyConfirmed, setPrivacyPolicyConfirmed] =
        React.useState(false);
    const [showTosValidationError, setShowTosValidationError] =
        React.useState(false);
    const [showPrivacyValidationError, setShowPrivacyValidationError] =
        React.useState(false);
    const titleId = React.useId();
    const tosValidationId = React.useId();
    const privacyValidationId = React.useId();
    const hasTerms = termsOfService.trim().length > 0;
    const hasPrivacyPolicy = privacyPolicy.trim().length > 0;

    function handleSubmit() {
        if (isPending || submitDisabled) return;

        const missingTosConfirmation = !tosConfirmed;
        const missingPrivacyPolicyConfirmation =
            hasPrivacyPolicy && !privacyPolicyConfirmed;
        setShowTosValidationError(missingTosConfirmation);
        setShowPrivacyValidationError(missingPrivacyPolicyConfirmation);

        if (missingTosConfirmation || missingPrivacyPolicyConfirmation) {
            return;
        }

        onSubmit(tosConfirmed, privacyPolicyConfirmed);
    }

    return (
        <Dialog
            open={open}
            onClose={() => {
                if (!isPending) onClose();
            }}
            aria-labelledby={titleId}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle id={titleId}>Request account</DialogTitle>
            <DialogContent>
                {hasPrivacyPolicy && (
                    <Typography variant="subtitle1" sx={{ mb: 1 }}>
                        Terms of Service
                    </Typography>
                )}
                <Typography sx={{ whiteSpace: "pre-wrap", mb: 2 }}>
                    {hasTerms
                        ? termsOfService
                        : "No additional terms have been provided."}
                </Typography>
                {hasPrivacyPolicy && (
                    <>
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>
                            Privacy policy
                        </Typography>
                        <Box
                            sx={{
                                whiteSpace: "pre-wrap",
                                mb: 2,
                                maxHeight: "40vh",
                                overflowY: "auto",
                            }}
                        >
                            {privacyPolicy}
                        </Box>
                    </>
                )}
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}
                <FormControl error={showTosValidationError} required>
                    <FormControlLabel
                        required
                        control={
                            <Checkbox
                                required
                                checked={tosConfirmed}
                                disabled={isPending}
                                onChange={(event) => {
                                    setTosConfirmed(event.target.checked);
                                    if (event.target.checked) {
                                        setShowTosValidationError(false);
                                    }
                                }}
                                slotProps={{
                                    input: {
                                        "aria-invalid": showTosValidationError,
                                        "aria-describedby":
                                            showTosValidationError
                                                ? tosValidationId
                                                : undefined,
                                    },
                                }}
                            />
                        }
                        label={
                            hasTerms
                                ? "I have read and accept the Terms of Service."
                                : "I have read the information above and confirm that I wish to request an account."
                        }
                    />
                    {showTosValidationError && (
                        <FormHelperText id={tosValidationId} role="alert">
                            Please check this checkbox to continue.
                        </FormHelperText>
                    )}
                </FormControl>
                {hasPrivacyPolicy && (
                    <FormControl
                        error={showPrivacyValidationError}
                        required
                        sx={{ display: "flex", mt: 1 }}
                    >
                        <FormControlLabel
                            required
                            control={
                                <Checkbox
                                    required
                                    checked={privacyPolicyConfirmed}
                                    disabled={isPending}
                                    onChange={(event) => {
                                        setPrivacyPolicyConfirmed(
                                            event.target.checked
                                        );
                                        if (event.target.checked) {
                                            setShowPrivacyValidationError(
                                                false
                                            );
                                        }
                                    }}
                                    slotProps={{
                                        input: {
                                            "aria-invalid":
                                                showPrivacyValidationError,
                                            "aria-describedby":
                                                showPrivacyValidationError
                                                    ? privacyValidationId
                                                    : undefined,
                                        },
                                    }}
                                />
                            }
                            label="I have read and accept the privacy policy."
                        />
                        {showPrivacyValidationError && (
                            <FormHelperText
                                id={privacyValidationId}
                                role="alert"
                            >
                                Please check this checkbox to continue.
                            </FormHelperText>
                        )}
                    </FormControl>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={isPending}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={isPending || submitDisabled}
                >
                    {isPending ? "Submitting…" : "Submit request"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
