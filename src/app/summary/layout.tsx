'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";

export default function Summary_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className={"h-[100vh] flex flex-col"}>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        area="Zusammenfassung und Dokumentation"
                        setShowLex={setShowLex}
                        step={5}
                />
                <div className={"h-[83vh] max-h-[83vh]"}>
                    {children}
                </div>
            </div>
    )
}