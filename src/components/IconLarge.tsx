// React imports
import React from "react";

// Custom imports
import useConfig from "../hooks/useConfig.ts";
import iconToSrc from "../utils/iconToSrc.ts";

export default function IconLarge(
    props: React.ImgHTMLAttributes<HTMLImageElement>
): React.ReactElement {
    const { icon_lg } = useConfig();
    const { style, ...imageProps } = props;

    return (
        <img
            {...imageProps}
            alt="Logo"
            aria-hidden="true"
            src={icon_lg ? iconToSrc(icon_lg) : "/icon_long.png"}
            style={{
                filter: icon_lg ? undefined : "brightness(0) invert(1)",
                ...style,
            }}
        />
    );
}
