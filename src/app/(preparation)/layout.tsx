import "@/app/(preparation)/layout.css"
import React from "react";

export default function PreparationLayout({children}: Readonly<{ children: React.ReactNode; }>) {

    return (
            <div className={"preparation-layout"}>
                {children}
            </div>
    )
}