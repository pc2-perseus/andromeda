import type { Organization } from "../../../../../types/perseus/Organization.ts";
import type { MyProject } from "../../../types/project.ts";
import {
    buildBibtexEntry,
    isValidDOI,
    looksLikeBibtex,
    type ThesisAuthor,
} from "../../../utils/publications.ts";
import type {
    AddPublicationErrors,
    AddPublicationFormState,
    StructuredPublicationSource,
} from "./types.ts";

export function findProjectOrganizationName(
    project: MyProject,
    organizations: Organization[]
): string {
    return (
        organizations.find(
            (organization) => organization._id === project.affiliation_id
        )?.name ?? ""
    );
}

function createDefaultAuthor(currentUser?: {
    firstname: string;
    lastname: string;
}): ThesisAuthor[] {
    return [
        {
            firstname: currentUser?.firstname ?? "",
            lastname: currentUser?.lastname ?? "",
        },
    ];
}

export function createInitialState({
    currentYear,
    defaultOrganization,
    currentUser,
}: {
    currentYear: string;
    defaultOrganization: string;
    currentUser?: {
        firstname: string;
        lastname: string;
    };
}): AddPublicationFormState {
    return {
        source: "doi",
        doi: "",
        bibtex: "",
        title: "",
        year: currentYear,
        organization: defaultOrganization,
        abstract: "",
        authors: createDefaultAuthor(currentUser),
    };
}

export function validateForm(
    state: AddPublicationFormState
): AddPublicationErrors {
    const errors: AddPublicationErrors = {};

    if (state.source === "doi") {
        if (!isValidDOI(state.doi)) {
            errors.doi = "Please enter a valid DOI.";
        }

        return errors;
    }

    if (state.source === "bibtex") {
        if (!looksLikeBibtex(state.bibtex)) {
            errors.bibtex = "The BibTeX syntax looks incomplete or invalid.";
        }

        return errors;
    }

    const trimmedYear = state.year.trim();
    const numericYear = Number(trimmedYear);
    const hasInvalidAuthor = state.authors.some(
        (author) =>
            author.firstname.trim() === "" || author.lastname.trim() === ""
    );

    if (hasInvalidAuthor) {
        errors.authors = "Each author needs a first and last name.";
    }

    if (state.title.trim() === "") {
        errors.title = "Please enter a title.";
    }

    if (
        trimmedYear.length !== 4 ||
        !Number.isInteger(numericYear) ||
        numericYear < 1000 ||
        numericYear > 9999
    ) {
        errors.year = "Please enter a four-digit year.";
    }

    if (state.organization.trim() === "") {
        errors.organization = "Please enter an organization.";
    }

    return errors;
}

export function buildSubmissionPayload(state: AddPublicationFormState): {
    ptype: "doi" | "bibtex";
    content: string;
    abstract?: string;
} {
    if (state.source === "doi") {
        return {
            ptype: "doi",
            content: state.doi.trim(),
        };
    }

    if (state.source === "bibtex") {
        return {
            ptype: "bibtex",
            content: state.bibtex.trim(),
            abstract: state.abstract.trim() || undefined,
        };
    }

    return {
        ptype: "bibtex",
        content: buildBibtexEntry({
            kind: state.source as StructuredPublicationSource,
            authors: state.authors,
            title: state.title,
            year: state.year,
            organization: state.organization,
        }),
        abstract: state.abstract.trim() || undefined,
    };
}
