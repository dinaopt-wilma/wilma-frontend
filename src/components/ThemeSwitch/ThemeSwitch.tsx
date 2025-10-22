'use client';
import React, {useEffect, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faDesktop, faMoon, faSun} from "@fortawesome/free-solid-svg-icons";
import useDarkreader from "@/hooks/DarkReader";
import "./ThemeSwitch.css";

const ThemeSwitch = () => {
    const [, {setMode}, mode] = useDarkreader(undefined, undefined, undefined, true);
    const [theme, setTheme] = useState(mode);

    useEffect(() => {
        setMode(theme);
    }, [theme, setMode]);

    const handleThemeChange = () => {
        if (theme === "system") setTheme("light");
        else if (theme === "light") setTheme("dark");
        else setTheme("system");
    };

    const getIcon = () => {
        if (theme === "system") return faDesktop;
        if (theme === "light") return faSun;
        return faMoon;
    };

    return (
            <div className="theme-switch-container">
                <button
                        onClick={handleThemeChange}
                        className={`theme-switch-button ${theme === "dark" ? "dark" : ""}`}
                >
                    <FontAwesomeIcon
                            icon={getIcon()}
                            className={`theme-switch-icon ${theme === "dark" ? "dark" : ""}`}
                    />
                    <span className={`theme-switch-text ${theme === "dark" ? "dark" : ""}`}>
          {theme}
        </span>
                </button>
            </div>
    );
};

export default ThemeSwitch;
