import React from "react";
import {
    Alert,
    Box,
    Container,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Pagination,
    Paper,
    Select,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import useProjectsQuery from "../../hooks/useProjectsQuery.ts";
import useSearchParams from "../../hooks/useSearchParams.ts";
import Filters, { type ProjectOverviewFilters } from "./Filters.tsx";
import Item from "./item.tsx";
import Skeleton from "./Skeleton.tsx";

const DEFAULT_PAGE_SIZE = 30;
const PAGE_SIZE_OPTIONS = [10, 20, 30];

function parsePageSize(value: string | null): number {
    const pageSize = Number(value ?? DEFAULT_PAGE_SIZE);

    return PAGE_SIZE_OPTIONS.includes(pageSize) ? pageSize : DEFAULT_PAGE_SIZE;
}

export default function List(): React.ReactElement {
    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get("search") ?? "";
    const selectedProjectTypes = searchParams.getAll("project_types");
    const selectedScientificFieldKeys =
        searchParams.getAll("scientific_fields");
    const pageSize = parsePageSize(searchParams.get("page_size"));

    const filters: ProjectOverviewFilters = {
        search,
        projectTypes: selectedProjectTypes,
        scientificFields: selectedScientificFieldKeys,
    };

    const page = Math.max(Number(searchParams.get("page") ?? "1"), 1);
    const { data, isPending, isError } = useProjectsQuery({
        search,
        projectTypes: filters.projectTypes,
        scientificFields: filters.scientificFields,
        page,
        pageSize,
    });

    const projectTypesKey = selectedProjectTypes.join("\0");
    const scientificFieldsKey = selectedScientificFieldKeys.join("\0");

    const updateSearch = React.useCallback(
        (searchValue: string) => {
            setSearchParams({
                search: searchValue,
                project_types:
                    projectTypesKey.length > 0
                        ? projectTypesKey.split("\0")
                        : [],
                scientific_fields:
                    scientificFieldsKey.length > 0
                        ? scientificFieldsKey.split("\0")
                        : [],
                page_size: pageSize,
            });
        },
        [pageSize, projectTypesKey, scientificFieldsKey, setSearchParams]
    );

    function updateFilters(nextFilters: ProjectOverviewFilters) {
        setSearchParams({
            search: nextFilters.search,
            project_types: nextFilters.projectTypes,
            scientific_fields: nextFilters.scientificFields,
            page_size: pageSize,
        });
    }

    function updatePageSize(event: SelectChangeEvent<number>) {
        setSearchParams({
            search,
            project_types: selectedProjectTypes,
            scientific_fields: selectedScientificFieldKeys,
            page: 1,
            page_size: Number(event.target.value),
        });
    }

    const projects = data?.items ?? [];
    const pageCount = Math.max(Math.ceil((data?.count ?? 0) / pageSize), 1);

    return (
        <Container maxWidth="xl" sx={{ py: 2 }}>
            <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 1 }}>
                <Filters
                    filters={filters}
                    onChange={updateFilters}
                    onSearchChange={updateSearch}
                />
            </Paper>

            {isError && (
                <Alert severity="error">
                    There was an error loading public projects.
                </Alert>
            )}

            {!isError && isPending && <Skeleton />}

            {!isError && !isPending && projects.length === 0 && (
                <Alert severity="info">
                    No public projects match these filters.
                </Alert>
            )}

            {!isError && projects.length > 0 && (
                <>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            mb: 2,
                        }}
                    >
                        <FormControl size="small" sx={{ minWidth: 160 }}>
                            <InputLabel id="project-overview-page-size-label">
                                Projects per page
                            </InputLabel>
                            <Select<number>
                                labelId="project-overview-page-size-label"
                                value={pageSize}
                                label="Projects per page"
                                onChange={updatePageSize}
                            >
                                {PAGE_SIZE_OPTIONS.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                    <Grid container spacing={2}>
                        {projects.map((project) => (
                            <Grid
                                key={project.project_oid}
                                size={{ xs: 12, sm: 6, lg: 4 }}
                            >
                                <Item project={project} />
                            </Grid>
                        ))}
                    </Grid>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mt: 3,
                        }}
                    >
                        {pageCount > 1 && (
                            <Pagination
                                page={page}
                                count={pageCount}
                                onChange={(_event, value) => {
                                    setSearchParams({
                                        search,
                                        project_types: selectedProjectTypes,
                                        scientific_fields:
                                            selectedScientificFieldKeys,
                                        page: value,
                                        page_size: pageSize,
                                    });
                                }}
                            />
                        )}
                    </Box>
                </>
            )}
        </Container>
    );
}
