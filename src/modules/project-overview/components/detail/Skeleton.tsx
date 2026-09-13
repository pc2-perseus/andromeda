import React from "react";
import {
    Box,
    Button,
    Container,
    Paper,
    Skeleton as MuiSkeleton,
    Stack,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function Skeleton(): React.ReactElement {
    return (
        <Container maxWidth="lg" sx={{ py: 2 }}>
            <Button disabled startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
                All projects
            </Button>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "260px 1fr" },
                    gap: 3,
                    alignItems: "start",
                }}
            >
                <Stack spacing={2}>
                    <MuiSkeleton
                        variant="rectangular"
                        sx={{ width: "100%", aspectRatio: "4 / 3" }}
                    />
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: 1 }}>
                        <Stack spacing={2}>
                            <MuiSkeleton width="65%" />
                            <MuiSkeleton width="90%" />
                            <MuiSkeleton width="75%" />
                            <MuiSkeleton width="50%" />
                            <MuiSkeleton width="85%" />
                        </Stack>
                    </Paper>
                </Stack>

                <Box>
                    <MuiSkeleton height={58} sx={{ mb: 2 }} />
                    <Stack spacing={1}>
                        <MuiSkeleton />
                        <MuiSkeleton />
                        <MuiSkeleton />
                        <MuiSkeleton width="85%" />
                    </Stack>
                </Box>
            </Box>
        </Container>
    );
}
