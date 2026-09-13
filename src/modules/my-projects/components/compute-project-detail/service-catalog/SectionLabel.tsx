import React from "react";
import { Typography } from "@mui/material";

export default function SectionLabel({
    children,
}: {
    children: React.ReactNode;
}): React.ReactElement {
    return (
        <Typography
            variant="overline"
            sx={{
                color: "text.secondary",
                fontSize: 10,
                letterSpacing: 0.8,
                lineHeight: 1.2,
            }}
        >
            {children}
        </Typography>
    );
}
