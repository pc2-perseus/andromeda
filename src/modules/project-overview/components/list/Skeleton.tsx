import React from "react";
import {
    Card,
    CardContent,
    Grid,
    Skeleton as MuiSkeleton,
    Stack,
} from "@mui/material";

export default function Skeleton(): React.ReactElement {
    return (
        <Grid container spacing={2}>
            {Array.from({ length: 6 }).map((_, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <Card
                        variant="outlined"
                        sx={{ height: "100%", borderRadius: 1 }}
                    >
                        <MuiSkeleton
                            variant="rectangular"
                            sx={{ aspectRatio: "16 / 9" }}
                        />
                        <CardContent>
                            <Stack spacing={1.5}>
                                <MuiSkeleton width="45%" />
                                <MuiSkeleton height={30} />
                                <MuiSkeleton />
                                <MuiSkeleton />
                                <MuiSkeleton width="75%" />
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}
