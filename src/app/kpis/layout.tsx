import {Header} from "@/components/Header/Header";
import React from "react";
import {KPIFooter} from "@/components/KPI-Footer/KPIFooter";

export default function KPI_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <section className={"h-full flex flex-col"}>
            <Header area={"KPI Bewertung"}/>
            {children}
            <KPIFooter />
        </section>
    )
}