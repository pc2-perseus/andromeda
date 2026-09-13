import React from "react";
import { MenuItem, TextField } from "@mui/material";
import useProjectsOverviewQuery from "../../hooks/useProjectsOverviewQuery.ts";
import useProjectSelection from "../../hooks/useProjectSelection.ts";
import useIsSubmitting from "../../hooks/useIsSubmitting.ts";
import useVisibleProjects from "../../hooks/useVisibleProjects.ts";
import FormFieldSkeleton from "./FormFieldSkeleton.tsx";

export default function Project(): React.ReactElement {
    const {
        data: projects = [],
        isPending: loading,
        isError,
    } = useProjectsOverviewQuery();
    const visibleProjects = useVisibleProjects(projects);
    const { value, setValue } = useProjectSelection();
    const isSubmitting = useIsSubmitting();
    const projectInitRef = React.useRef(false);

    React.useEffect(() => {
        if (visibleProjects.length === 0) {
            setValue("");
            return;
        }

        const hasSelectedProject = visibleProjects.some(
            (project) => project._id === value
        );
        if (!hasSelectedProject && !projectInitRef.current) {
            setValue(visibleProjects[0]._id ?? "");
            projectInitRef.current = true;
        }
    }, [setValue, value, visibleProjects]);

    const helperText = isError
        ? "Projects could not be loaded."
        : visibleProjects.length === 0
          ? "No user-related projects are available."
          : "Projects are sorted by start date, newest first.";

    if (loading) {
        return <FormFieldSkeleton />;
    }

    return (
        <TextField
            select
            fullWidth
            label="Project"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            error={isError}
            disabled={loading || isSubmitting}
            helperText={helperText}
        >
            <MenuItem key="none" value="">
                None
            </MenuItem>
            {visibleProjects.map((project) => (
                <MenuItem key={project._id} value={project._id ?? ""}>
                    {project.abbreviation?.trim() ||
                        project.title?.trim() ||
                        "Unnamed project"}
                </MenuItem>
            ))}
        </TextField>
    );
}
