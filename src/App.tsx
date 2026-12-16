// React imports
import React, { Suspense } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";

// MUI imports
import { Alert, AlertTitle, CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

// Custom imports
import isDarkModeActive, { setDarkMode } from "./utils/isDarkModeActive.ts";
import Navbar from "./modules/navbar";
import "./App.css";
import Footer from "./modules/footer";
import PageRouter from "./PageRouter.tsx";
import initializeTheme from "./fundamental/initializeTheme.ts";
import GlobalAlert from "./modules/global-alert";
import useConfigQuery from "./hooks/useConfigQuery.ts";
import useResourcesQuery from "./hooks/useResourcesQuery.ts";
import useConfig from "./hooks/useConfig.ts";
import useAuth from "./hooks/useAuth.ts";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { SnackbarProvider } from "notistack";
import Loading from "./pages/Loading.tsx";
import Error from "./pages/Error.tsx";

function AppLayout({
    updateMode,
}: {
    updateMode: (isDarkMode: boolean) => void;
}): React.ReactElement {
    useConfigQuery();
    const resourceQuery = useResourcesQuery();
    useAuth();

    const location = useLocation();
    const isModuleRoute = location.pathname.startsWith("/module/");
    const config = useConfig();

    return (
        <>
            {!isModuleRoute && <Navbar />}
            {config.enabled_modules.includes("global-alert") && <GlobalAlert />}
            <main>
                {resourceQuery.isError && (
                    <Alert severity="error" sx={{ m: 2 }}>
                        <AlertTitle>
                            Could not load clusters and resources
                        </AlertTitle>
                        Some project and system status details may be
                        unavailable.
                    </Alert>
                )}
                <PageRouter />
            </main>
            {!isModuleRoute && <Footer updateMode={updateMode} />}
        </>
    );
}

function ThemedApp({
    isDarkMode,
    updateMode,
}: {
    isDarkMode: boolean;
    updateMode: (isDarkMode: boolean) => void;
}): React.ReactElement {
    const config = useConfig();
    const theme = React.useMemo(
        () => initializeTheme(isDarkMode, config.theme),
        [config.theme, isDarkMode]
    );

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppLayout updateMode={updateMode} />
        </ThemeProvider>
    );
}

export default function App(): React.ReactElement {
    const systemPrefersDarkMode: boolean = useMediaQuery(
        "(prefers-color-scheme: dark)"
    );

    const [storedChoice, setStoredChoice] = React.useState<boolean | null>(
        isDarkModeActive
    );
    const isDarkMode = storedChoice ?? systemPrefersDarkMode;

    function updateMode(isDarkMode: boolean) {
        setStoredChoice(isDarkMode);
        setDarkMode(isDarkMode);
    }

    const baseTheme = React.useMemo(
        () => initializeTheme(isDarkMode),
        [isDarkMode]
    );

    return (
        <ThemeProvider theme={baseTheme}>
            <CssBaseline />
            <SnackbarProvider autoHideDuration={6000}>
                <BrowserRouter basename={import.meta.env.BASE_URL}>
                    <QueryErrorResetBoundary>
                        {({ reset }) => (
                            <ErrorBoundary
                                onReset={reset}
                                fallbackRender={(props) => <Error {...props} />}
                            >
                                <Suspense fallback={<Loading />}>
                                    <ThemedApp
                                        isDarkMode={isDarkMode}
                                        updateMode={updateMode}
                                    />
                                </Suspense>
                            </ErrorBoundary>
                        )}
                    </QueryErrorResetBoundary>
                </BrowserRouter>
            </SnackbarProvider>
        </ThemeProvider>
    );
}
