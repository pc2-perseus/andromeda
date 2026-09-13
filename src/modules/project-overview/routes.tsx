import type { RouteElement } from "../../types/RouteElement.ts";
import ProjectOverview from "./index.tsx";
import ProjectOverviewDetail from "./components/detail";

export const routes: RouteElement[] = [
    {
        path: "/project-overview",
        element: <ProjectOverview />,
        requiresLogin: false,
    },
    {
        path: "/project-overview/:projectOid",
        element: <ProjectOverviewDetail />,
        requiresLogin: false,
    },
];
