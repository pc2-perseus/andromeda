import React from "react";
import AddIcon from "@mui/icons-material/Add";
import {
    Alert,
    Button,
    Card,
    CardContent,
    Grid,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    buildBibtexEntry,
    createBibtexCitekey,
    formatBibtexAuthors,
    type ThesisAuthor,
} from "../../../../../utils/publications.ts";
import type { StructuredPublicationSource } from "../../types.ts";
import type { StructuredPublicationSectionProps } from "./types.ts";

function StructuredMetadataFields({
    title,
    year,
    organization,
    titleError,
    yearError,
    organizationError,
    onTitleChange,
    onYearChange,
    onOrganizationChange,
}: {
    title: string;
    year: string;
    organization: string;
    titleError?: string;
    yearError?: string;
    organizationError?: string;
    onTitleChange: (value: string) => void;
    onYearChange: (value: string) => void;
    onOrganizationChange: (value: string) => void;
}): React.ReactElement {
    return (
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 8 }}>
                <TextField
                    label="Title"
                    value={title}
                    onChange={(event) => onTitleChange(event.target.value)}
                    error={Boolean(titleError)}
                    helperText={titleError ?? " "}
                    fullWidth
                    required
                />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                    label="Year"
                    value={year}
                    onChange={(event) => onYearChange(event.target.value)}
                    error={Boolean(yearError)}
                    helperText={yearError ?? " "}
                    fullWidth
                    required
                />
            </Grid>
            <Grid size={12}>
                <TextField
                    label="Organization"
                    value={organization}
                    onChange={(event) =>
                        onOrganizationChange(event.target.value)
                    }
                    error={Boolean(organizationError)}
                    helperText={
                        organizationError ??
                        "This defaults to the project's affiliation organization, but can be changed."
                    }
                    fullWidth
                    required
                />
            </Grid>
        </Grid>
    );
}

function AuthorsSection({
    authors,
    error,
    onUpdateAuthor,
    onAddAuthor,
    onRemoveAuthor,
}: {
    authors: ThesisAuthor[];
    error?: string;
    onUpdateAuthor: (
        index: number,
        key: keyof ThesisAuthor,
        value: string
    ) => void;
    onAddAuthor: () => void;
    onRemoveAuthor: (index: number) => void;
}): React.ReactElement {
    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={2}>
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <Typography variant="subtitle1">Authors</Typography>
                        <Button onClick={onAddAuthor} startIcon={<AddIcon />}>
                            Add author
                        </Button>
                    </Stack>

                    {authors.map((author, index) => (
                        <Grid key={index} container spacing={2}>
                            <Grid size={{ xs: 12, md: 5 }}>
                                <TextField
                                    label={`Author ${index + 1} first name`}
                                    value={author.firstname}
                                    onChange={(event) =>
                                        onUpdateAuthor(
                                            index,
                                            "firstname",
                                            event.target.value
                                        )
                                    }
                                    fullWidth
                                    required
                                />
                            </Grid>
                            <Grid size={{ xs: 12, md: 5 }}>
                                <TextField
                                    label={`Author ${index + 1} last name`}
                                    value={author.lastname}
                                    onChange={(event) =>
                                        onUpdateAuthor(
                                            index,
                                            "lastname",
                                            event.target.value
                                        )
                                    }
                                    fullWidth
                                    required
                                />
                            </Grid>
                            <Grid size={{ xs: 12, md: 2 }}>
                                <Button
                                    fullWidth
                                    sx={{ height: "100%" }}
                                    disabled={authors.length === 1}
                                    onClick={() => onRemoveAuthor(index)}
                                >
                                    Remove
                                </Button>
                            </Grid>
                        </Grid>
                    ))}

                    {error ? <Alert severity="error">{error}</Alert> : null}
                </Stack>
            </CardContent>
        </Card>
    );
}

function AbstractSection({
    value,
    onChange,
}: {
    value: string;
    onChange: (value: string) => void;
}): React.ReactElement {
    return (
        <TextField
            label="Abstract"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            multiline
            minRows={4}
            fullWidth
        />
    );
}

function BibtexPreview({
    citekey,
    authorField,
    bibtex,
}: {
    citekey: string;
    authorField: string;
    bibtex: string;
}): React.ReactElement {
    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={1}>
                    <Typography variant="subtitle1">
                        Generated BibTeX preview
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Citekey: {citekey}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Author field: {authorField || " "}
                    </Typography>
                    <TextField
                        label="BibTeX preview"
                        value={bibtex}
                        multiline
                        minRows={8}
                        fullWidth
                        slotProps={{
                            input: {
                                readOnly: true,
                            },
                        }}
                    />
                </Stack>
            </CardContent>
        </Card>
    );
}

export default function StructuredPublicationFields({
    state,
    errors,
    onStateChange,
}: StructuredPublicationSectionProps): React.ReactElement {
    const structuredSource = state.source as StructuredPublicationSource;
    const generatedCitekey = createBibtexCitekey(
        state.authors[0]?.lastname ?? "",
        state.year
    );
    const generatedAuthorString = formatBibtexAuthors(state.authors);
    const generatedBibtex = buildBibtexEntry({
        kind: structuredSource,
        authors: state.authors,
        title: state.title,
        year: state.year,
        organization: state.organization,
    });

    function updateAuthor(
        index: number,
        key: keyof ThesisAuthor,
        value: string
    ) {
        onStateChange((current) => ({
            ...current,
            authors: current.authors.map((author, currentIndex) =>
                currentIndex === index ? { ...author, [key]: value } : author
            ),
        }));
    }

    function addAuthor() {
        onStateChange((current) => ({
            ...current,
            authors: [...current.authors, { firstname: "", lastname: "" }],
        }));
    }

    function removeAuthor(index: number) {
        onStateChange((current) => ({
            ...current,
            authors: current.authors.filter(
                (_, currentIndex) => currentIndex !== index
            ),
        }));
    }

    return (
        <Stack spacing={2.5}>
            <StructuredMetadataFields
                title={state.title}
                year={state.year}
                organization={state.organization}
                titleError={errors.title}
                yearError={errors.year}
                organizationError={errors.organization}
                onTitleChange={(value) =>
                    onStateChange((current) => ({
                        ...current,
                        title: value,
                    }))
                }
                onYearChange={(value) =>
                    onStateChange((current) => ({
                        ...current,
                        year: value,
                    }))
                }
                onOrganizationChange={(value) =>
                    onStateChange((current) => ({
                        ...current,
                        organization: value,
                    }))
                }
            />

            <AuthorsSection
                authors={state.authors}
                error={errors.authors}
                onUpdateAuthor={updateAuthor}
                onAddAuthor={addAuthor}
                onRemoveAuthor={removeAuthor}
            />

            <AbstractSection
                value={state.abstract}
                onChange={(value) =>
                    onStateChange((current) => ({
                        ...current,
                        abstract: value,
                    }))
                }
            />

            <BibtexPreview
                citekey={generatedCitekey}
                authorField={generatedAuthorString}
                bibtex={generatedBibtex}
            />
        </Stack>
    );
}
