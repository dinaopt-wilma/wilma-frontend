'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React, {useState} from "react";


export default function Topics() {

    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);

    return (
            <div className={"overflow-hidden"}>
                <TopicContainer totalProgress={totalProgress} setTotalProgress={setTotalProgress}
                                currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                />
            </div>
    )
}