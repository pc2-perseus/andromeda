import type { ProjectManagementUser } from "../../../types/project.ts";

export function fullName(user: ProjectManagementUser): string {
    return [user.title, user.firstname, user.lastname]
        .filter(Boolean)
        .join(" ");
}
