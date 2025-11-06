'use client';
import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faDesktop, faMoon, faSun} from "@fortawesome/free-solid-svg-icons";
import "./ThemeSwitch.css";
import {useTheme} from "@/providers/ThemeProvider";

const ThemeSwitch = () => {
    const {theme, toggleTheme} = useTheme();

    const getIcon = () => {
        if (theme === "system") return faDesktop;
        if (theme === "light") return faSun;
        return faMoon;
    };

    return (
            <div className="theme-switch-container">
                <button
                        onClick={toggleTheme}
                        className={"theme-switch-button"}
                >
                    <FontAwesomeIcon
                            icon={getIcon()}
                            className={"theme-switch-icon"}
                    />
                </button>
            </div>
    );
};

export default ThemeSwitch;
