import React from "react";
import AddIcon from "@mui/icons-material/Add";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import {
    Alert,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Stack,
    Typography,
} from "@mui/material";

import useProfileOptionsQuery from "../../../../profile/hooks/useProfileOptionsQuery.ts";
import useAddPublicationMutation from "../../../hooks/useAddPublicationMutation.ts";
import useIsPIorPC from "../../../hooks/useIsPIorPC.ts";
import useProjectPublicationsQuery from "../../../hooks/useProjectPublicationsQuery.ts";
import type { MyProject } from "../../../types/project.ts";
import AutoHideSnackbar from "../user-management/AutoHideSnackbar.tsx";
import AddPublicationDialog from "./components/AddPublicationDialog";
import PublicationList from "./components/PublicationList.tsx";
import { findProjectOrganizationName } from "./utils.ts";

export default function Publications({
    project,
}: {
    project: MyProject;
}): React.ReactElement {
    const canAddPublication = useIsPIorPC(project);
    const projectId = project._id ?? "";
    const addMutation = useAddPublicationMutation(projectId);
    const publicationsQuery = useProjectPublicationsQuery(projectId);
    const profileOptionsQuery = useProfileOptionsQuery();
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [dialogVersion, setDialogVersion] = React.useState(0);

    const publications = publicationsQuery.data ?? project.publications;
    const defaultOrganization = profileOptionsQuery.data
        ? findProjectOrganizationName(
              project,
              profileOptionsQuery.data.organizations
          )
        : "";

    return (
        <Stack spacing={2}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{
                    alignItems: { xs: "flex-start", sm: "center" },
                    justifyContent: "space-between",
                }}
            >
                <Stack spacing={0.5}>
                    <Typography variant="h4">Publications</Typography>
                    <Typography color="text.secondary">
                        Publications related to this project.
                    </Typography>
                </Stack>

                {canAddPublication ? (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => {
                            setDialogVersion((current) => current + 1);
                            setDialogOpen(true);
                        }}
                    >
                        Add publication
                    </Button>
                ) : null}
            </Stack>

            {publicationsQuery.isError ? (
                <Alert severity="error">
                    There was an error loading the publications for this
                    project.
                </Alert>
            ) : null}

            {addMutation.isError ? (
                <Alert severity="error">
                    There was an error adding the publication. Please try again.
                </Alert>
            ) : null}

            {publicationsQuery.isPending ? (
                <Card variant="outlined">
                    <CardContent sx={{ py: 6 }}>
                        <Stack
                            spacing={2}
                            sx={{ alignItems: "center", textAlign: "center" }}
                        >
                            <CircularProgress />
                            <Typography color="text.secondary">
                                Loading publications
                            </Typography>
                        </Stack>
                    </CardContent>
                </Card>
            ) : publications.length === 0 ? (
                <Card variant="outlined">
                    <CardContent sx={{ py: 6 }}>
                        <Stack
                            spacing={2}
                            sx={{ alignItems: "center", textAlign: "center" }}
                        >
                            <ArticleOutlinedIcon color="disabled" />
                            <Typography color="text.secondary">
                                No publications have been added yet.
                            </Typography>
                        </Stack>
                    </CardContent>
                </Card>
            ) : (
                <Stack spacing={2}>
                    <PublicationList publications={publications} />
                </Stack>
            )}

            <AddPublicationDialog
                key={dialogVersion}
                open={dialogOpen}
                loading={addMutation.isPending}
                defaultOrganization={defaultOrganization}
                onClose={() => setDialogOpen(false)}
                onSubmit={(payload) => addMutation.mutateAsync(payload)}
            />

            {addMutation.isSuccess ? (
                <AutoHideSnackbar severity="success">
                    Publication added successfully.
                </AutoHideSnackbar>
            ) : null}
        </Stack>
    );
}
