import React from "react";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Box, IconButton, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";

export default function ExpandableText({
    content,
    isHtml = false,
}: {
    content: string | null | undefined;
    isHtml?: boolean;
}): React.ReactElement {
    const [showAll, setShowAll] = React.useState(false);
    const [isOverflowing, setIsOverflowing] = React.useState(false);
    const textRef = React.useRef<HTMLDivElement>(null);

    // Measure if the content exceeds the 2-line height constraint
    React.useLayoutEffect(() => {
        const element = textRef.current;
        if (element) {
            const hasOverflow = element.scrollHeight > element.clientHeight;
            setIsOverflowing(hasOverflow);
        }
    }, [content]);

    if (!content) {
        return <></>;
    }

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "flex-start",
                width: "100%",
            }}
        >
            <Box
                ref={textRef}
                sx={{
                    flex: 1,
                    minWidth: 0,
                    fontSize: "0.875rem",
                    color: "text.secondary",
                    overflow: "hidden",

                    ...(showAll
                        ? {}
                        : {
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                          }),

                    ...(isHtml
                        ? {
                              a: {
                                  color: "inherit",
                                  textDecoration: "underline",
                              },
                              "a:hover": {
                                  color: grey.A700,
                              },
                          }
                        : {}),
                }}
            >
                {isHtml ? (
                    <Box
                        dangerouslySetInnerHTML={{
                            __html: content,
                        }}
                    />
                ) : (
                    <Typography
                        component="span"
                        variant="body2"
                        color="text.secondary"
                    >
                        {content}
                    </Typography>
                )}
            </Box>

            {/* Render the toggle icon ONLY when the text actually overflows */}
            {isOverflowing && (
                <IconButton
                    size="small"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => {
                        event.stopPropagation();
                        setShowAll((previous) => !previous);
                    }}
                    sx={{
                        ml: 0.5,
                        mt: -0.5,
                        flexShrink: 0,
                    }}
                    aria-label={showAll ? "Show less" : "Show more"}
                >
                    {showAll ? (
                        <KeyboardArrowUpIcon fontSize="small" />
                    ) : (
                        <KeyboardArrowDownIcon fontSize="small" />
                    )}
                </IconButton>
            )}
        </Box>
    );
}
