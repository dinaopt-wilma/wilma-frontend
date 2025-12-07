'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import NavButtons from "@/components/NavButtons/NavButtons";

export default function Matrix_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className="layout-container">
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={4}
                        area="Wesentlichkeitsmatrix"
                        setShowLex={setShowLex}
                />
                <div className={"layout-children-container"}>
                    {children}
                    <NavButtons prevUrl={"/rating"} nextUrl={"/summary"}/>
                </div>
            </div>
    )
}