type ThesisKind = "bachelor" | "master" | "phd" | "other";

export type ThesisAuthor = {
    firstname: string;
    lastname: string;
};

export const DOI_PATTERN = /^10\.\d{4,9}\/\S+$/i;

export function isValidDOI(value: string): boolean {
    return DOI_PATTERN.test(value.trim());
}

export function looksLikeBibtex(value: string): boolean {
    const trimmed = value.trim();

    if (!/^@\w+\s*[{(]/.test(trimmed)) {
        return false;
    }

    const stack: string[] = [];

    for (const char of trimmed) {
        if (char === "{") {
            stack.push(char);
        } else if (char === "}") {
            if (stack.at(-1) !== "{") {
                return false;
            }
            stack.pop();
        }
    }

    return (
        stack.length === 0 && /[})]\s*$/.test(trimmed) && trimmed.includes(",")
    );
}

function escapeBibtexValue(value: string): string {
    return value
        .replaceAll("\\", "\\\\")
        .replaceAll("{", "\\{")
        .replaceAll("}", "\\}");
}

export function formatBibtexAuthors(authors: ThesisAuthor[]): string {
    return authors
        .map(
            (author) => `${author.lastname.trim()}, ${author.firstname.trim()}`
        )
        .join(" and ");
}

export function createBibtexCitekey(
    firstAuthorLastname: string,
    year: string
): string {
    const normalizedLastname = firstAuthorLastname
        .trim()
        .normalize("NFKD")
        .replace(/[^\p{Letter}\p{Number}]+/gu, "");

    return `${normalizedLastname || "Publication"}${year.trim()}`;
}

export function buildBibtexEntry({
    kind,
    authors,
    title,
    year,
    organization,
}: {
    kind: ThesisKind;
    authors: ThesisAuthor[];
    title: string;
    year: string;
    organization: string;
}): string {
    const typeByKind: Record<ThesisKind, string> = {
        bachelor: "@misc",
        master: "@mastersthesis",
        phd: "@phdthesis",
        other: "@misc",
    };
    const citekey = createBibtexCitekey(authors[0]?.lastname ?? "", year);
    const lines = [
        `${typeByKind[kind]}{${citekey},`,
        `  author = {${escapeBibtexValue(formatBibtexAuthors(authors))}},`,
        `  title = {${escapeBibtexValue(title.trim())}},`,
        `  year = {${escapeBibtexValue(year.trim())}},`,
        `  organization = {${escapeBibtexValue(organization.trim())}},`,
    ];

    if (kind === "bachelor") {
        lines.push(`  note = {Bachelor's thesis},`);
    }

    lines.push("}");

    return lines.join("\n");
}
