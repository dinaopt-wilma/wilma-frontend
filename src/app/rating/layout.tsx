'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import NavButtons from "@/components/NavButtons/NavButtons";
import Joyride from "@/components/Joyride";
import {ratingJoyride} from "@/app/rating/joyride";
import Image from "next/image";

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
                                <Image src={"/images/Bewertungsschema.png"} alt={"Rating"} width={800} height={800}/>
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