'use client'
import {Header} from "@/components/Header/Header";
import React, {useEffect, useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import {getProgress} from "@/api/progress";
import StepError from "@/components/StepError/stepError";
import ProgressGuard from "@/components/ProgressGuard/ProgressGuard";

export default function Summary_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className={"h-[100vh] flex flex-col"}>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={5}
                        area="Zusammenfassung und Dokumentation"
                        setShowLex={setShowLex}
                />
                <div className={"h-[83vh] max-h-[83vh]"}>
                        {children}
                </div>
            </div>
    )
}