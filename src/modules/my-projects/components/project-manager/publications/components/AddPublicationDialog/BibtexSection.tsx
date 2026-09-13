import React from "react";
import { TextField } from "@mui/material";

import type { BibtexSectionProps } from "./types.ts";

export default function BibtexSection({
    bibtex,
    abstract,
    error,
    onBibtexChange,
    onAbstractChange,
}: BibtexSectionProps): React.ReactElement {
    return (
        <>
            <TextField
                label="BibTeX"
                value={bibtex}
                onChange={(event) => onBibtexChange(event.target.value)}
                error={Boolean(error)}
                helperText={
                    error ?? "We only validate that the syntax looks correct."
                }
                multiline
                minRows={8}
                fullWidth
                required
            />
            <TextField
                label="Abstract"
                value={abstract}
                onChange={(event) => onAbstractChange(event.target.value)}
                multiline
                minRows={4}
                fullWidth
            />
        </>
    );
}
