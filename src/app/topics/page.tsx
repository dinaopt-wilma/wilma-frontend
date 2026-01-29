'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React from "react";
import {useTopicContext} from "@/providers/TopicContextProvider";
import {TypeChoicePopup} from "@/components/TopicChoice/TypeChoicePopup";

const TopicMapping = {
    "ESRS": "ESRS",
    "VSME_BASE": "VSME - Basis",
    "VSME_EXTRA": "VSME - Basis und umfassend",
    "VSME_CUSTOM": "",
}


export default function Topics() {
    const {topicLevel, setTopicLevel} = useTopicContext();

    if (topicLevel === null) return <TypeChoicePopup/>

    return (
            <div className={"grow"}>
                <div className="relative">
                    <button
                            onClick={() => setTopicLevel(null)}
                            title={"Standard ändern"}
                            className="absolute top-0 left-0 m-2"
                    >
                        {TopicMapping[topicLevel]}
                    </button>
                </div>
                <TopicContainer/>
            </div>
    )
}