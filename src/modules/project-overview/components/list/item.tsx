import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    Chip,
    Stack,
    Typography,
} from "@mui/material";
import type { PublicProjectOverview } from "../../types/PublicProjectOverview.ts";
import LoadImage from "../LoadImage.tsx";

function projectTitle(project: PublicProjectOverview): string {
    return project.public_information.title ?? "Untitled project";
}

export default function Item({
    project,
}: {
    project: PublicProjectOverview;
}): React.ReactElement {
    return (
        <Card variant="outlined" sx={{ height: "100%", borderRadius: 1 }}>
            <CardActionArea
                component={RouterLink}
                to={`/project-overview/${encodeURIComponent(
                    project.project_oid
                )}`}
                sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                }}
            >
                <LoadImage
                    imageUrl={project.public_image_url}
                    aspectRatio="16 / 9"
                />
                <CardContent
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        flexGrow: 1,
                        gap: 1.5,
                    }}
                >
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            minHeight: 24,
                        }}
                    >
                        <Typography
                            variant="caption"
                            color="primary"
                            sx={{
                                fontWeight: 700,
                                textTransform: "uppercase",
                            }}
                        >
                            {project.affiliation ?? "Affiliation unavailable"}
                        </Typography>
                        {project.project_type !== null && (
                            <Chip label={project.project_type} size="small" />
                        )}
                    </Stack>
                    <Typography
                        variant="h6"
                        component="h2"
                        sx={{
                            lineHeight: 1.2,
                            display: "-webkit-box",
                            overflow: "hidden",
                            WebkitBoxOrient: "vertical",
                            WebkitLineClamp: 2,
                        }}
                    >
                        {projectTitle(project)}
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            display: "-webkit-box",
                            overflow: "hidden",
                            WebkitBoxOrient: "vertical",
                            WebkitLineClamp: 4,
                        }}
                    >
                        {project.public_information.description ??
                            "No public description available."}
                    </Typography>
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ mt: "auto", alignItems: "center" }}
                    >
                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block" }}
                            >
                                Principal Investigator
                            </Typography>
                            <Typography variant="body2" noWrap>
                                {project.principal_investigator ??
                                    "Name unavailable"}
                            </Typography>
                        </Box>
                    </Stack>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}
