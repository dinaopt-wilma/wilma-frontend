'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React, {useState} from "react";
import {Header} from "@/components/Header/Header";


export default function Topics() {

    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);

    return (
            <body className={"overflow-hidden"}>
            <div>
                <Header area={"Schritt 1: Identifikation der wesentlichen Themen"} currentProgress={currentProgress}/>
                <TopicContainer totalProgress={totalProgress} setTotalProgress={setTotalProgress}
                                currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}/>
            </div>
            </body>
    )
}