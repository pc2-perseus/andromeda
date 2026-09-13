import React from "react";
import { Chip, Stack } from "@mui/material";

export default function ServiceTags({
    tags,
}: {
    tags: string[];
}): React.ReactElement | null {
    if (tags.length === 0) {
        return null;
    }

    return (
        <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{ flexWrap: "wrap" }}
        >
            {tags.map((tag) => (
                <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    variant="outlined"
                    color="primary"
                    sx={{
                        height: 22,
                        ".MuiChip-label": {
                            px: 1,
                        },
                    }}
                />
            ))}
        </Stack>
    );
}
