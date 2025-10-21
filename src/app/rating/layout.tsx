'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import NavButtons from "@/components/NavButtons/NavButtons";

export default function Rating_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className="layout-container">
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
                <div className={"layout-children-container"}>
                    {children}
                    <NavButtons prevUrl="/iros" nextUrl="/matrix"/>
                </div>
            </div>
    )
}