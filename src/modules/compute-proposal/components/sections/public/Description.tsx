// React imports
import React from "react";

// MUI imports
import { TextField } from "@mui/material";

// Custom imports
import InfoInput from "../../../../../components/InfoInput.tsx";
import { PUBLIC_DESCRIPTION_MAX_LENGTH } from "../../../constants/validation.ts";
import useModuleConfig from "../../../hooks/useModuleConfig.ts";
import usePublicDescription from "../../../hooks/usePublicDescription.ts";
import useValidationErrors from "../../../hooks/useValidationErrors.ts";

export default function Description(): React.ReactElement | null {
    const config = useModuleConfig();
    const errors = useValidationErrors();

    const [description, setPublicDescription] = usePublicDescription();

    if (!config) {
        return null;
    }

    return (
        <InfoInput infoText={config.info_texts.public_description}>
            <TextField
                label={`Public description (max. ${PUBLIC_DESCRIPTION_MAX_LENGTH} characters)`}
                value={description ?? ""}
                helperText={
                    errors["public_information.description"] ??
                    `${(description ?? "").length} / ${PUBLIC_DESCRIPTION_MAX_LENGTH} characters used`
                }
                error={
                    "public_information.description" in errors ||
                    (description ?? "").length > PUBLIC_DESCRIPTION_MAX_LENGTH
                }
                required
                multiline
                rows={6}
                onChange={(e) => setPublicDescription(e.currentTarget.value)}
                fullWidth
            />
        </InfoInput>
    );
}
