import {useEffect, useMemo, useRef, useState} from 'react';

export type Mode = 'system' | 'light' | 'dark';

export type Action = {
    setMode: (mode: Mode) => void;
    toggle: () => void;
    collectCSS: () => Promise<string>;
};

export type Result = [boolean, Action, Mode];

const defaultTheme = {
    brightness: 100,
    contrast: 90,
    sepia: 10,
};

const defaultFixes = {
    invert: [],
    css: '',
    ignoreInlineStyle: ['.js-plotly-plot *', '.js-plotly-plot'],
    ignoreImageAnalysis: [],
};

const isValidMode = (value: string | null): value is Mode => {
    return value === 'system' || value === 'light' || value === 'dark';
};

export default function useDarkreader(
    defaultDarken: boolean = false,
    theme?: any,
    fixes?: any,
    allowSystem: boolean = false
): Result {
    const STORAGE_KEY = 'darkreader-mode';

    const getInitialMode = (): Mode => {
        if (typeof window === 'undefined') {
            return defaultDarken ? 'dark' : 'light';
        }

        const storedValue = localStorage.getItem(STORAGE_KEY);
        if (isValidMode(storedValue)) {
            if (storedValue === 'system' && !allowSystem) {
                return defaultDarken ? 'dark' : 'light';
            }
            return storedValue;
        }
        return allowSystem ? 'system' : defaultDarken ? 'dark' : 'light';
    };

    const [mode, setMode] = useState<Mode>(getInitialMode);
    const [isDark, setIsDark] = useState(false);
    const lastApplied = useRef<Mode | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;

        let isCancelled = false;

        async function setupDarkMode() {
            const darkreader = await import("darkreader");
            if (isCancelled) return;

            const {
                auto: followSystemColorScheme,
                disable: disableDarkMode,
                enable: enableDarkMode,
                setFetchMethod,
            } = darkreader;

            setFetchMethod(window.fetch);

            const applyMode = (selectedMode: Mode) => {
                if (selectedMode !== "system") followSystemColorScheme(false);

                const mergedFixes = {
                    ...defaultFixes,
                    ...fixes,
                    ignoreInlineStyle: [
                        ...(defaultFixes.ignoreInlineStyle || []),
                        ...((fixes?.ignoreInlineStyle) || [])
                    ]
                };

                if (selectedMode === "system" && allowSystem) {
                    followSystemColorScheme({...defaultTheme, ...theme}, mergedFixes);
                } else if (selectedMode === "dark") {
                    enableDarkMode({...defaultTheme, ...theme}, mergedFixes);
                } else {
                    disableDarkMode();
                }
            };

            applyMode(mode);

            const isDarkNow =
                mode === "dark" ||
                (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

            setIsDark(isDarkNow);
            localStorage.setItem(STORAGE_KEY, mode);
            lastApplied.current = mode;
        }

        setupDarkMode();

        return () => {
            isCancelled = true;
        };
    }, [mode, allowSystem, theme, fixes]);

    const action = useMemo<Action>(() => {
        const toggle = () => {
            setMode(prev => {
                if (prev === 'light') return 'dark';
                if (prev === 'dark') return allowSystem ? 'system' : 'light';
                return 'light';
            });
        };

        const setModeAndStore = (newMode: Mode) => {
            if (newMode === 'system' && !allowSystem) return;
            setMode(newMode);
        };

        const collectCSS = async () => {
            const darkreader = await import("darkreader");
            return darkreader.exportGeneratedCSS();
        };

        return {toggle, setMode: setModeAndStore, collectCSS};
    }, [allowSystem]);

    return [isDark, action, mode];
}