import React from "react";
import {
    Autocomplete,
    Box,
    Checkbox,
    Chip,
    FormControl,
    InputLabel,
    ListItemText,
    MenuItem,
    Select,
    Skeleton,
    TextField,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import type { ScientificField } from "../../../../types/perseus/ScientificField.ts";
import useDebouncedControlledValue from "../../../../hooks/useDebouncedControlledValue.ts";
import useFiltersQuery from "../../hooks/useFiltersQuery.ts";

export type ProjectOverviewFilters = {
    search: string;
    projectTypes: string[];
    scientificFields: string[];
};

export default function Filters({
    filters,
    onChange,
    onSearchChange,
}: {
    filters: ProjectOverviewFilters;
    onChange: (filters: ProjectOverviewFilters) => void;
    onSearchChange: (search: string) => void;
}): React.ReactElement {
    const { data, isPending } = useFiltersQuery();
    const projectTypes = data?.project_types ?? [];
    const scientificFields = data?.scientific_fields ?? [];
    const projectTypesDisabled = isPending || projectTypes.length === 0;
    const scientificFieldsDisabled = isPending || scientificFields.length === 0;
    const [search, setSearch] = useDebouncedControlledValue({
        value: filters.search,
        onChange: onSearchChange,
    });

    function fieldKey(field: ScientificField): string {
        return `${field.version}/${field.subject_id}`;
    }

    function fieldLabel(field: ScientificField): string {
        return `${field.subject_id} ${field.name ?? ""}`.trim();
    }

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    md: "280px 240px minmax(320px, 420px)",
                },
                gap: 1.5,
                alignItems: "center",
                justifyContent: "start",
            }}
        >
            <TextField
                label="Search"
                value={search}
                fullWidth
                onChange={(event) => setSearch(event.target.value)}
            />
            {isPending ? (
                <Skeleton
                    variant="rounded"
                    height={56}
                    sx={{ borderRadius: 1 }}
                />
            ) : (
                <FormControl fullWidth>
                    <InputLabel id="project-type-filter-label">
                        Project types
                    </InputLabel>
                    <Select<string[]>
                        labelId="project-type-filter-label"
                        multiple
                        disabled={projectTypesDisabled}
                        value={filters.projectTypes}
                        label="Project types"
                        onChange={(event: SelectChangeEvent<string[]>) => {
                            const value = event.target.value;
                            onChange({
                                ...filters,
                                search,
                                projectTypes:
                                    typeof value === "string"
                                        ? value.split(",")
                                        : value,
                            });
                        }}
                        renderValue={(selected) => selected.join(", ")}
                    >
                        {projectTypes.map((projectType) => (
                            <MenuItem key={projectType} value={projectType}>
                                <Checkbox
                                    checked={filters.projectTypes.includes(
                                        projectType
                                    )}
                                />
                                <ListItemText primary={projectType} />
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            )}
            {isPending ? (
                <Skeleton
                    variant="rounded"
                    height={56}
                    sx={{ borderRadius: 1 }}
                />
            ) : (
                <Autocomplete
                    multiple
                    loading={isPending}
                    disabled={scientificFieldsDisabled}
                    options={scientificFields}
                    value={scientificFields.filter((field) =>
                        filters.scientificFields.includes(fieldKey(field))
                    )}
                    groupBy={(option) => option.research_area ?? "Other"}
                    getOptionLabel={fieldLabel}
                    isOptionEqualToValue={(option, value) =>
                        option.version === value.version &&
                        option.subject_id === value.subject_id
                    }
                    onChange={(_event, value) =>
                        onChange({
                            ...filters,
                            search,
                            scientificFields: value.map(fieldKey),
                        })
                    }
                    renderValue={(value, getItemProps) => {
                        const [firstField, ...remainingFields] = value;

                        if (firstField === undefined) {
                            return null;
                        }

                        const { key, ...itemProps } = getItemProps({
                            index: 0,
                        });

                        return [
                            <Chip
                                key={key}
                                label={fieldLabel(firstField)}
                                size="small"
                                {...itemProps}
                                sx={{ maxWidth: 220 }}
                            />,
                            remainingFields.length > 0 && (
                                <Box
                                    key="remaining-scientific-fields"
                                    component="span"
                                    sx={{
                                        color: "text.secondary",
                                        fontSize: "0.875rem",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    +{remainingFields.length}
                                </Box>
                            ),
                        ];
                    }}
                    renderInput={(params) => (
                        <TextField {...params} label="Scientific fields" />
                    )}
                    sx={{
                        "& .MuiAutocomplete-inputRoot": {
                            flexWrap: "nowrap",
                        },
                    }}
                />
            )}
        </Box>
    );
}
