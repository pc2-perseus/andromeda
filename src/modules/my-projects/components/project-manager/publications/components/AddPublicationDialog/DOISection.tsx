import React from "react";
import { TextField } from "@mui/material";

import type { DOISectionProps } from "./types.ts";

export default function DOISection({
    doi,
    error,
    onChange,
}: DOISectionProps): React.ReactElement {
    return (
        <TextField
            label="DOI"
            value={doi}
            onChange={(event) => onChange(event.target.value)}
            error={Boolean(error)}
            helperText={error ?? " "}
            fullWidth
            required
        />
    );
}
