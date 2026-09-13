import type { Theme, ThemeOptions } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import type {} from "@mui/x-date-pickers/themeAugmentation";

const primary = {
    main: "#1495bf",
    light: "#18afe1",
    dark: "#107597",
};

const secondary = {
    main: "#4d998b",
    light: "#8cc5ba",
    dark: "#33665c",
};

export default function initializeTheme(
    isDarkMode: boolean,
    themeOptions?: ThemeOptions
): Theme {
    const defaultThemeOptions: ThemeOptions = {
        palette: {
            secondary: secondary,
            primary: primary,
            mode: isDarkMode ? "dark" : "light",
            background: {
                default: isDarkMode ? "#212529" : "#ffffff",
                paper: isDarkMode ? "#212529" : "#ffffff",
            },
        },
        components: {
            MuiOutlinedInput: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                        },
                    }),
                },
            },
            MuiPickersOutlinedInput: {
                styleOverrides: {
                    root: ({ theme }) => ({
                        "&:hover .MuiPickersOutlinedInput-notchedOutline": {
                            borderColor: theme.palette.primary.main,
                        },
                    }),
                },
            },
        },
    };

    if (themeOptions === undefined) {
        return createTheme(defaultThemeOptions);
    }

    return createTheme(defaultThemeOptions, themeOptions);
}
