import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    Chip,
    Container,
    Divider,
    Link,
    Paper,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PublicIcon from "@mui/icons-material/Public";
import ScienceIcon from "@mui/icons-material/Science";
import parseMarkdown from "../../../../utils/parseMarkdown.ts";
import useProjectQuery from "../../hooks/useProjectQuery.ts";
import type { PublicProjectOverview } from "../../types/PublicProjectOverview.ts";
import DetailSkeleton from "./Skeleton.tsx";

function formatDate(date: Date): string {
    if (isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleDateString("de-DE", { timeZone: "UTC" });
}

function title(project: PublicProjectOverview): string {
    return project.public_information.title ?? "Untitled project";
}

export default function ProjectOverviewDetail(): React.ReactElement {
    const { projectOid } = useParams();
    const navigate = useNavigate();
    const {
        data: project,
        isPending,
        isError,
    } = useProjectQuery(projectOid ?? "");

    if (isError) {
        return (
            <Container sx={{ py: 2 }}>
                <Alert severity="error">
                    There was an error loading this public project.
                </Alert>
            </Container>
        );
    }

    if (isPending || project === undefined) {
        return <DetailSkeleton />;
    }

    return (
        <Container maxWidth="lg" sx={{ py: 2 }}>
            <Button
                onClick={() => navigate(-1)}
                startIcon={<ArrowBackIcon />}
                sx={{ mb: 2 }}
            >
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
                    {project.public_image_url === null ? (
                        <Box
                            sx={{
                                width: "100%",
                                aspectRatio: "4 / 3",
                                bgcolor: "action.hover",
                                color: "text.secondary",
                                display: "grid",
                                placeItems: "center",
                                borderRadius: 1,
                            }}
                        >
                            <Typography variant="subtitle2">
                                No image available
                            </Typography>
                        </Box>
                    ) : (
                        <Box
                            component="img"
                            src={project.public_image_url}
                            alt=""
                            sx={{
                                width: "100%",
                                aspectRatio: "4 / 3",
                                objectFit: "cover",
                                borderRadius: 1,
                            }}
                        />
                    )}
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: 1 }}>
                        <Stack spacing={2}>
                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{ alignItems: "center" }}
                            >
                                <Box sx={{ minWidth: 0 }}>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Principal Investigator
                                    </Typography>
                                    <Typography variant="body2">
                                        {project.principal_investigator ??
                                            "Name unavailable"}
                                    </Typography>
                                </Box>
                            </Stack>
                            <Divider />
                            <Stack spacing={0.5}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Affiliation
                                </Typography>
                                <Typography variant="body2">
                                    {project.affiliation ??
                                        "Affiliation unavailable"}
                                </Typography>
                            </Stack>
                            <Stack spacing={0.5}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Project duration
                                </Typography>
                                <Stack
                                    direction="row"
                                    spacing={1}
                                    sx={{ alignItems: "center" }}
                                >
                                    <CalendarMonthIcon
                                        fontSize="small"
                                        color="primary"
                                    />
                                    <Typography variant="body2">
                                        {formatDate(project.start)} -{" "}
                                        {formatDate(project.end)}
                                    </Typography>
                                </Stack>
                            </Stack>
                            {project.project_type !== null && (
                                <Stack spacing={0.5}>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Project type
                                    </Typography>
                                    <Box>
                                        <Chip
                                            label={project.project_type}
                                            size="small"
                                        />
                                    </Box>
                                </Stack>
                            )}
                            {project.scientific_fields.length > 0 && (
                                <Stack spacing={0.75}>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Scientific fields
                                    </Typography>
                                    {project.scientific_fields.map((field) => {
                                        const label = `${field.subject_id} ${
                                            field.name ?? ""
                                        }`.trim();

                                        return (
                                            <Tooltip key={label} title={label}>
                                                <Chip
                                                    icon={<ScienceIcon />}
                                                    label={label}
                                                    size="small"
                                                    sx={{
                                                        justifyContent:
                                                            "flex-start",
                                                    }}
                                                />
                                            </Tooltip>
                                        );
                                    })}
                                </Stack>
                            )}
                            {project.public_information.links.length > 0 && (
                                <Stack spacing={0.75}>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Links
                                    </Typography>
                                    {project.public_information.links.map(
                                        (href) => (
                                            <Link
                                                key={href}
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                sx={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: 0.75,
                                                    wordBreak: "break-word",
                                                }}
                                            >
                                                <PublicIcon fontSize="small" />
                                                {href}
                                            </Link>
                                        )
                                    )}
                                </Stack>
                            )}
                        </Stack>
                    </Paper>
                </Stack>

                <Box>
                    <Typography
                        variant="h3"
                        component="h1"
                        sx={{ mb: 2, lineHeight: 1.1 }}
                    >
                        {title(project)}
                    </Typography>
                    <Box
                        sx={{
                            typography: "body1",
                            lineHeight: 1.7,
                            "& p:first-of-type": { mt: 0 },
                            "& p": { mb: 2 },
                        }}
                    >
                        {parseMarkdown(
                            project.public_information.description ??
                                "No public description available."
                        )}
                    </Box>
                </Box>
            </Box>
        </Container>
    );
}
