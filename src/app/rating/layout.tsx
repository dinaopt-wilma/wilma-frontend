'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import NavButtons from "@/components/NavButtons/NavButtons";
import Joyride from "@/components/Joyride";
import {ratingJoyride} from "@/app/rating/joyride";

export default function Rating_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    const [showLex, setShowLex] = useState<boolean>(false);
    const [tutorial, setTutorial] = useState(false);

    return (
            <div className="layout-container">
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={3}
                        area={"Bewertung von IROs"}
                        setShowLex={setShowLex}
                        setTutorial={setTutorial}
                        helpText={
                            <div>
                                <img src={"/images/Bewertungsschema.png"} alt={"Rating"}/>
                            </div>
                        }
                />
                <div className={"layout-children-container"}>
                    <Joyride tutorial={tutorial} setTutorial={setTutorial} steps={ratingJoyride.steps}/>
                    {children}
                    <NavButtons prevUrl="/iros" nextUrl="/matrix"/>
                </div>
            </div>
    )
}