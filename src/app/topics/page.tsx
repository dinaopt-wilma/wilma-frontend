'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React, {useEffect, useState} from "react";
import {useTopicContext} from "@/app/topics/context";
import {getChosenType} from "@/api/topics";
import {keycloak} from "@/auth/keycloak";
import {TypeChoicePopup} from "@/components/TopicChoice/TypeChoicePopup";

const TopicMapping = {
    "ESRS": "ESRS",
    "VSME_BASE": "VSME - Basis",
    "VSME_EXTRA": "VSME - Basis und umfassend",
    "VSME_CUSTOM": "",
}


export default function Topics() {
    const [currentProgress, setCurrentProgress] = useState(0);
    const [totalProgress, setTotalProgress] = useState(0);
    const {topicLevel, setTopicLevel} = useTopicContext();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getChosenType(keycloak.token ?? '').then(r => {
            setTopicLevel(r.type);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
                <div>
                    Loading...
                </div>
        )
    }

    if (topicLevel === null) {
        return (
                <TypeChoicePopup/>
        )
    }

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

                <TopicContainer totalProgress={totalProgress} setTotalProgress={setTotalProgress}
                                currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                />
            </div>
    )
}