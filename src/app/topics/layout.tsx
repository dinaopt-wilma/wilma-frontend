'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import ProgressGuard from "@/components/ProgressGuard/ProgressGuard";

export default function Topics_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className={"h-[100vh] flex flex-col"}>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={1}
                        area={"Identifikation der wesentlichen Themen"}
                        setShowLex={setShowLex}
                />
                    <div className={"h-[83vh] max-h-[83vh]"}>
                        <ProgressGuard requiredStep={1}>
                            {children}
                        </ProgressGuard>
                    </div>
            </div>
    )
}