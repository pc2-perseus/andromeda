export default function iconToSrc(icon: string): string {
    if (icon.startsWith("data:")) {
        return icon;
    }

    return `data:image/png;base64,${icon}`;
}
