'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React, {useState} from "react";
import {Header} from "@/components/Header/Header";
import LexChat from "@/components/LexChat/LexChat";


export default function Topics() {

    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);

    return (
            <div className={"overflow-hidden"}>
                <div>
                    <TopicContainer totalProgress={totalProgress} setTotalProgress={setTotalProgress}
                                    currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                    />
                </div>
            </div>
    )
}