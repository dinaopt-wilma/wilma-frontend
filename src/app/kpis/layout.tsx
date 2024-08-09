import {Header} from "@/components/Header/Header";
import React from "react";

export default async function KPI_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <section className={"h-full flex flex-col"}>
            <Header area={"KPI Angabe"}/>
            {children}
        </section>
    )
}