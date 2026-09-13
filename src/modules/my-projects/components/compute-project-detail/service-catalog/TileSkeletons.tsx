import React from "react";
import { Box, Skeleton } from "@mui/material";

export default function TileSkeletons({
    count = 4,
}: {
    count?: number;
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
            {Array.from({ length: count }, (_, index) => (
                <Skeleton
                    key={index}
                    variant="rounded"
                    height={86}
                    sx={{ borderRadius: 1 }}
                />
            ))}
        </Box>
    );
}
