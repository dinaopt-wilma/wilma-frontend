'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import ProgressGuard from "@/components/ProgressGuard/ProgressGuard";

export default function KPI_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className={"h-[100vh] flex flex-col"}>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={3}
                        area={"Bewertung von IROs"}
                        setShowLex={setShowLex}
                        helpText={
                            <div>
                                <img src={"/images/Bewertungsschema.png"} alt={"Rating"}/>
                            </div>
                        }
                />
                <div className={"h-[83vh] max-h-[83vh]"}>
                    <ProgressGuard requiredStep={3}>
                        {children}
                    </ProgressGuard>
                </div>
            </div>
    )
}