import React from "react";
import { TextField } from "@mui/material";

import { PUBLICATION_SOURCE_OPTIONS } from "../../constants.ts";
import type { PublicationSource } from "../../types.ts";
import type { SourceSectionProps } from "./types.ts";

export default function SourceSection({
    source,
    onChange,
}: SourceSectionProps): React.ReactElement {
    return (
        <TextField
            select
            label="Publication type"
            value={source}
            onChange={(event) =>
                onChange(event.target.value as PublicationSource)
            }
            slotProps={{ select: { native: true } }}
            fullWidth
        >
            {PUBLICATION_SOURCE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </TextField>
    );
}
