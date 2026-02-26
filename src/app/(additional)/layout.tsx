import React from "react";
import {Header} from "@/components/Header/Header";

export default function EggLayout({children}: Readonly<{ children: React.ReactNode; }>) {
    return (
            <div className={"layout-container"}>
                <Header simple/>
                <div className={"layout-children-container"}>
                    {children}
                </div>
            </div>
    )
}