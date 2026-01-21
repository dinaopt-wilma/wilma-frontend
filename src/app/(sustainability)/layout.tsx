'use client'
import React from "react";
import {usePathname} from "next/navigation";
import {Header} from "@/components/Header/Header";

export default function PreparationLayout({children}: Readonly<{ children: React.ReactNode; }>) {
    const pathname = usePathname();

    const getArea = () => {
        switch (pathname) {
            case "/results":
                return "Best Practices und Maßnahmenplan"
            case "/strategy":
                return "Nachhaltigkeitsstrategie"
            case "/risk-management":
                return "Risikomanagement"
            case "/management-system":
                return "Verknüpfung mit Managementsystemen"
            case "/further-procedure":
                return "Weiteres Vorgehen"
            default:
                return ""
        }
    }

    return (
            <div className={"layout-container"}>
                <Header area={getArea()} step={6}/>
                <div className={"layout-children-container"}>
                    {children}
                </div>
            </div>
    )
}