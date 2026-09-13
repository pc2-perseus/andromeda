import React from "react";

import {
    Box,
    Divider,
    List,
    ListItem,
    ListItemText,
    Typography,
    useTheme,
} from "@mui/material";

import type { Publication } from "../../../../../../types/perseus/Publication.ts";
import ExpandableText from "./ExpandableText.tsx";
import isoToLocaleString from "./isoToLocaleString.ts";

type PublicationDetails = NonNullable<Publication["details"]>[number];

type MergedPublicationDetails = {
    title: string | null;
    authors: string[];
    abstract: string | null;
    venue: string | null;
    publisher: string | null;
    year: number | null;
    citation_count: number | null;
    journal: string | null;
    bibtex: string | null;
    created: string | null;
    source: string;
};

/**
 * Merge publication details from the available sources.
 *
 * Semantic Scholar is preferred first, followed by Crossref.
 * Individual fields are only filled if they have not already
 * been provided by a previous source.
 */
function mergeDetails(details: PublicationDetails[]): MergedPublicationDetails {
    const merged: MergedPublicationDetails = {
        title: null,
        authors: [],
        abstract: null,
        venue: null,
        publisher: null,
        year: null,
        citation_count: null,
        journal: null,
        bibtex: null,
        created: null,
        source: "",
    };

    const sourceOrder = ["semanticscholar", "crossref"];
    const orderedDetails = [
        ...sourceOrder.flatMap((source) =>
            details.filter((item) => item.source === source)
        ),
        ...details.filter((item) => !sourceOrder.includes(item.source)),
    ];

    for (const detailsItem of orderedDetails) {
        if (merged.title === null && detailsItem.title) {
            merged.title = detailsItem.title;
        }

        if (merged.authors.length === 0 && detailsItem.authors?.length > 0) {
            merged.authors = detailsItem.authors;
        }

        if (merged.abstract === null && detailsItem.abstract) {
            merged.abstract = detailsItem.abstract;
        }

        if (merged.venue === null && detailsItem.venue) {
            merged.venue = detailsItem.venue;
        }

        if (merged.publisher === null && detailsItem.publisher) {
            merged.publisher = detailsItem.publisher;
        }

        if (merged.year === null && detailsItem.year !== null) {
            merged.year = detailsItem.year;
        }

        if (
            merged.citation_count === null &&
            detailsItem.citation_count !== null
        ) {
            merged.citation_count = detailsItem.citation_count;
            merged.created = detailsItem.created;
            merged.source = detailsItem.source;
        }

        if (merged.journal === null && detailsItem.journal) {
            merged.journal = detailsItem.journal;
        }

        if (merged.bibtex === null && detailsItem.bibtex) {
            merged.bibtex = detailsItem.bibtex;
        }

        if (merged.created === null && detailsItem.created) {
            merged.created = detailsItem.created;
        }

        if (!merged.source && detailsItem.source) {
            merged.source = detailsItem.source;
        }
    }

    return merged;
}

export default function PublicationList({
    publications,
}: {
    publications: Publication[];
}): React.ReactElement {
    const theme = useTheme();

    return (
        <List>
            {publications.map((publication, index) => {
                const details = mergeDetails(publication.details ?? []);
                const secondary: string[] = [];

                if (details.authors.length > 0) {
                    secondary.push(details.authors.join(", "));
                }

                let venueLine = "";

                if (details.journal) {
                    venueLine = details.journal;
                } else if (details.venue) {
                    venueLine = details.venue;
                }

                if (details.year !== null) {
                    venueLine +=
                        venueLine.length > 0
                            ? ` • ${details.year}`
                            : details.year.toString();
                }

                if (details.publisher) {
                    venueLine +=
                        venueLine.length > 0
                            ? ` • ${details.publisher}`
                            : details.publisher;
                }

                if (venueLine.length > 0) {
                    secondary.push(venueLine);
                }

                if (details.citation_count !== null) {
                    const fetchedText =
                        details.created !== null
                            ? ` (fetched on ${isoToLocaleString(
                                  details.created
                              )} from ${details.source})`
                            : ` (fetched from ${details.source})`;

                    secondary.push(
                        `Cited by ${details.citation_count}${fetchedText}`
                    );
                }

                const title =
                    details.title ??
                    (publication.type === "doi"
                        ? `https://doi.org/${publication.content}`
                        : publication.content);
                const doiUrl = `https://doi.org/${publication.content}`;

                return (
                    <React.Fragment
                        key={publication._id ?? `${publication.type}-${index}`}
                    >
                        {index > 0 ? (
                            <Divider component="li" sx={{ ml: 2 }} />
                        ) : null}

                        <ListItem
                            sx={{
                                alignItems: "flex-start",
                            }}
                        >
                            <ListItemText
                                primary={
                                    publication.type === "doi" ? (
                                        <a
                                            href={doiUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                textDecoration: "none",
                                                color: theme.palette.primary
                                                    .main,
                                            }}
                                        >
                                            {title}
                                        </a>
                                    ) : (
                                        <Typography
                                            component="span"
                                            color="text.primary"
                                        >
                                            {title}
                                        </Typography>
                                    )
                                }
                                secondary={
                                    <>
                                        {secondary.map((line, lineIndex) => (
                                            <React.Fragment key={lineIndex}>
                                                {lineIndex > 0 ? <br /> : null}
                                                {line}
                                            </React.Fragment>
                                        ))}

                                        {details.abstract ? (
                                            <Box sx={{ mt: 1 }}>
                                                <ExpandableText
                                                    content={details.abstract}
                                                />
                                            </Box>
                                        ) : null}
                                    </>
                                }
                            />
                        </ListItem>
                    </React.Fragment>
                );
            })}
        </List>
    );
}
