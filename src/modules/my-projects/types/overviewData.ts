export const OverviewData = {
    JOBS: "JOBS",
    PRIORITIES: "PRIORITIES",
} as const;

export type OverviewData = (typeof OverviewData)[keyof typeof OverviewData];
