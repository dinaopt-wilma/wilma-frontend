'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React, {useState} from "react";
import {Header} from "@/components/Header/Header";
import LexChat from "@/components/LexChat/LexChat";


export default function Topics() {

    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <body className={"overflow-hidden"}>
            <LexChat enabled={showLex} setShowLex={setShowLex}/>
            <div>
                <Header
                        area={"Schritt 1: Identifikation der wesentlichen Themen"}
                        currentProgress={currentProgress}
                        setShowLex={setShowLex}
                />
                <TopicContainer totalProgress={totalProgress} setTotalProgress={setTotalProgress}
                                currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                />
            </div>
            </body>
    )
}