// React imports
import React from "react";

// MUI imports
import { Alert, AlertTitle, Dialog, Typography } from "@mui/material";

export default function ErrorDialog({
    error,
    validationErrors,
    onClose,
}: {
    error: string | null;
    validationErrors: { [key: string]: string };
    onClose: () => void;
}): React.ReactElement {
    return (
        <Dialog open={Boolean(error)} onClose={onClose} maxWidth="md" fullWidth>
            <Alert icon={false} severity={"error"}>
                <AlertTitle>
                    <Typography variant="h4" component="div">
                        Submission failed
                    </Typography>
                </AlertTitle>
                {error}
                {Object.keys(validationErrors).length > 0 && (
                    <ul>
                        {Object.entries(validationErrors).map(
                            ([path, message]) => (
                                <li key={path}>{message}</li>
                            )
                        )}
                    </ul>
                )}
            </Alert>
        </Dialog>
    );
}
