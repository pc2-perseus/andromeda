import React from "react";
import { Box } from "@mui/material";

export default function TileGrid({
    children,
}: {
    children: React.ReactNode;
}): React.ReactElement {
    return (
        <Box
            sx={{
                display: "grid",
                columnGap: 1,
                gridTemplateColumns: "repeat(auto-fill, minmax(94px, 1fr))",
                rowGap: 1.5,
            }}
        >
            {children}
        </Box>
    );
}
