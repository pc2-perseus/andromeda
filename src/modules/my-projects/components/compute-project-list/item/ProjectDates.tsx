import dayjs from "dayjs";
import React from "react";
import { Box, Stack, Typography } from "@mui/material";

import { remainingTime } from "../../../utils/timeframe.ts";

export default function ProjectDates({
    start,
    end,
}: {
    start?: Date | string | null;
    end?: Date | string | null;
}): React.ReactElement | null {
    if (!start && !end) {
        return null;
    }

    return (
        <Stack
            spacing={0.75}
            sx={{
                alignItems: { xs: "flex-start", sm: "flex-end" },
                textAlign: { xs: "left", sm: "right" },
                justifyContent: "flex-end",
                minWidth: { sm: 180, md: 210 },
            }}
        >
            {end && (
                <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontWeight: 600 }}
                >
                    {remainingTime(dayjs(end).toDate())}
                </Typography>
            )}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "auto auto",
                    columnGap: 1,
                    rowGap: 0.25,
                }}
            >
                {start && (
                    <>
                        <Typography variant="caption" color="text.secondary">
                            Start
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{ fontFamily: "monospace" }}
                        >
                            {dayjs(start).format("DD.MM.YYYY")}
                        </Typography>
                    </>
                )}
                {end && (
                    <>
                        <Typography variant="caption" color="text.secondary">
                            End
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{ fontFamily: "monospace" }}
                        >
                            {dayjs(end).format("DD.MM.YYYY")}
                        </Typography>
                    </>
                )}
            </Box>
        </Stack>
    );
}
