import React from "react";
import { Alert } from "@mui/material";

export default function ServiceCatalogError({
    hasError,
}: {
    hasError: boolean;
}): React.ReactElement | null {
    if (!hasError) {
        return null;
    }

    return (
        <Alert severity="error">
            There was an error loading service catalog data.
        </Alert>
    );
}
