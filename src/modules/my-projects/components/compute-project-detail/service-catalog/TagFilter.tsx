import React from "react";
import { Chip, Skeleton, Stack } from "@mui/material";

function TagFilterSkeleton(): React.ReactElement {
    return (
        <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{ flexWrap: "wrap", mt: -1 }}
        >
            <Skeleton variant="rounded" width={48} height={24} />
            <Skeleton variant="rounded" width={72} height={24} />
            <Skeleton variant="rounded" width={88} height={24} />
        </Stack>
    );
}

export default function TagFilter({
    isPending,
    selectedTag,
    tags,
    onSelectTag,
}: {
    isPending: boolean;
    selectedTag: string;
    tags: string[];
    onSelectTag: (tag: string) => void;
}): React.ReactElement {
    if (isPending) {
        return <TagFilterSkeleton />;
    }

    return (
        <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{ flexWrap: "wrap", mt: -1 }}
        >
            <Chip
                label="All"
                clickable
                size="small"
                color={selectedTag === "all" ? "primary" : "default"}
                variant={selectedTag === "all" ? "filled" : "outlined"}
                onClick={() => onSelectTag("all")}
            />
            {tags.map((tag) => (
                <Chip
                    key={tag}
                    label={tag}
                    clickable
                    size="small"
                    color={selectedTag === tag ? "primary" : "default"}
                    variant={selectedTag === tag ? "filled" : "outlined"}
                    onClick={() => onSelectTag(tag)}
                />
            ))}
        </Stack>
    );
}
