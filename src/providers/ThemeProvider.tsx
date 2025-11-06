'use client';
import React, {createContext, useContext, useEffect, useState} from "react";
import useDarkreader from "@/hooks/DarkReader";

type ThemeMode = "light" | "dark" | "system";

interface ThemeContextProps {
    theme: ThemeMode;
    isDark: boolean;
    setTheme: (theme: ThemeMode) => void;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider = ({children}: { children: React.ReactNode }) => {
    const [isDark, {setMode}, mode] = useDarkreader(undefined, undefined, undefined, true);
    const [theme, setTheme] = useState<ThemeMode>(mode);

    useEffect(() => {
        setMode(theme);
    }, [theme, setMode]);

    const toggleTheme = () => {
        setTheme(prev =>
                prev === "system" ? "light" : prev === "light" ? "dark" : "system"
        );
    };

    return (
            <ThemeContext.Provider value={{theme, isDark, setTheme, toggleTheme}}>
                {children}
            </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within a ThemeProvider");
    return context;
};
