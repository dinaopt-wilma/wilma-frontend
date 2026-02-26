'use client'
import {Header} from "@/components/Header/Header";
import React from "react";
import NavButtons from "@/components/NavButtons/NavButtons";

export default function Summary_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
            <div className="layout-container">
                <Header/>
                <div className="layout-children-container">
                    {children}
                    <NavButtons prevUrl={"/"} nextUrl={"/"}/>
                </div>
            </div>
    )
}