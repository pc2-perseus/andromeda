import React from "react";
import { Box, Skeleton, Typography } from "@mui/material";
import CONFIG from "../../../config.ts";

type Props = {
    imageUrl: string | null;
    aspectRatio: string;
    borderRadius?: number;
};

export default function LoadImage(props: Props): React.ReactElement {
    return <ImageWithLoading key={props.imageUrl} {...props} />;
}

function ImageWithLoading({
    imageUrl,
    aspectRatio,
    borderRadius = 0,
}: Props): React.ReactElement {
    const [status, setStatus] = React.useState<"loading" | "loaded" | "error">(
        "loading"
    );
    const unavailable = imageUrl === null || status === "error";

    return (
        <Box
            aria-busy={!unavailable && status === "loading"}
            sx={{
                width: "100%",
                aspectRatio,
                borderRadius,
                position: "relative",
                overflow: "hidden",
                flexShrink: 0,
                bgcolor: "action.hover",
                color: "text.secondary",
                display: "grid",
                placeItems: "center",
            }}
        >
            {unavailable ? (
                <Typography variant="subtitle2">No image available</Typography>
            ) : (
                <>
                    {status === "loading" && (
                        <Skeleton
                            variant="rectangular"
                            width="100%"
                            height="100%"
                            sx={{ position: "absolute", inset: 0 }}
                        />
                    )}
                    <Box
                        component="img"
                        src={`${CONFIG.GATEWAY_URL}/perseus/${imageUrl}`}
                        alt=""
                        onLoad={() => setStatus("loaded")}
                        onError={() => setStatus("error")}
                        sx={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            visibility:
                                status === "loaded" ? "visible" : "hidden",
                        }}
                    />
                </>
            )}
        </Box>
    );
}
