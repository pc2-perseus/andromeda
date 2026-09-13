export type SupportTicketProjectOverviewItem = {
    _id: string;
    abbreviation: string | null;
    title: string | null;
    foreign_id: string | null;
    source_name: string | null;
    project_type: string | null;
    start: string;
    end: string;
    is_active: boolean;
    is_followup: boolean | null;
    predecessor_id: string | null;
    current_states: string[];
};

export type SupportTicketProjectOverviewResponse = {
    items: SupportTicketProjectOverviewItem[];
};
