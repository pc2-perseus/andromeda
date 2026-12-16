export default function isDarkModeActive(): boolean | null {
    try {
        const storedChoice = localStorage.getItem("andromeda.isDarkMode");
        return storedChoice === null ? null : storedChoice === "y";
    } catch {
        return null;
    }
}

export function setDarkMode(active: boolean): void {
    try {
        localStorage.setItem("andromeda.isDarkMode", active ? "y" : "n");
    } catch {
        // The current session can still use the chosen mode without storage.
    }
}
