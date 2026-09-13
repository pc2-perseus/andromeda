import type { NavbarItem } from "../navbar/types/NavbarItem.ts";

export const navbar: NavbarItem[] = [
    {
        title: "Browse projects",
        order: 2,
        href: "/project-overview",
        condition: "always",
    },
];
