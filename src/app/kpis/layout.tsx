import {Header} from "@/components/Header/Header";
import React from "react";

export default async function KPI_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
            <div className={"h-[100vh] flex flex-col"}>
                <Header area={"Schritt 5: Zusammenstellung wesentliche Themen und KPIs"}/>
                <div className={"h-[83vh] max-h-[83vh]"}>
                    {children}
                </div>
            </div>
    )
}