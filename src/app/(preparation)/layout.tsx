'use client'
import React from "react";
import {usePathname} from "next/navigation";
import {Header} from "@/components/Header/Header";

export default function PreparationLayout({children}: Readonly<{ children: React.ReactNode; }>) {
    const pathname = usePathname();

    const getArea = () => {
        switch (pathname) {
            case "/business-analysis":
                return "Unternehmensanalyse und Umfeldanalyse"
            case "/communication-plan":
                return "Festlegung grober Zeit- und Kommunikationsplan"
            case "/company-profile":
                return "Unternehmensprofil"
            case "/stakeholder":
                return "Stakeholder"
            case "/strategy":
                return "Nachhaltigkeitsstrategie"
            case "/workgroup":
                return "Kernteam"
            default:
                return ""
        }
    }

    const getHelp = () => {
        switch (pathname) {
            case "/communication-plan":
                return "Mit Hilfe des Zeit- und Kommunikationsplans soll definiert werden: Wann, Wer, Was, Wie und an Wen kommuniziert wird."
            default:
                return ""
        }
    }

    return (
            <div className={"layout-container"}>
                <Header area={getArea()} step={0} helpText={getHelp()} />
                <div className={"layout-children-container"}>
                    {children}
                </div>
            </div>
    )
}