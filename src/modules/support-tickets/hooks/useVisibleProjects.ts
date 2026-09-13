import React from "react";
import type { SupportTicketProjectOverviewItem } from "../types/ProjectOverview.ts";

export default function useVisibleProjects(
    projects: SupportTicketProjectOverviewItem[]
): SupportTicketProjectOverviewItem[] {
    return React.useMemo(() => {
        const activeProjects = projects.filter((project) => project.is_active);
        const predecessorIdsOfActiveFollowUps = new Set(
            activeProjects.flatMap((project) => {
                if (!project.is_followup || project.predecessor_id === null) {
                    return [];
                }

                return [project.predecessor_id];
            })
        );

        return activeProjects.filter(
            (project) => !predecessorIdsOfActiveFollowUps.has(project._id)
        );
    }, [projects]);
}
