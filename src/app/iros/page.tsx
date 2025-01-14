'use client'
import {Header} from "@/components/Header/Header";
import React, {useEffect, useState} from "react";
import {getChosenTopics, putFullTopic} from "@/api/topics";
import {NO} from "@/constants/topic_status";
import {IROView} from "@/components/IROs/IROView/IROView";
import AreaHeader, {Area} from "@/components/AreaHeader/AreaHeader";
import LexChat from "@/components/LexChat/LexChat";

export default function IROPage() {
    const [topics, setTopics] = useState<full_topic[]>([]);
    let [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);

    let [area, setArea] = useState<Area>('E');


    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);
    let [showLex, setShowLex] = useState<boolean>(false);


    useEffect(() => {
        getChosenTopics().then(r => setTopics(r));
    }, []);

    useEffect(() => {
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [area]);

    useEffect(() => {
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [topics]);


    async function removeTopic(topic: full_topic) {
        let updated = topic;

        updated.status = NO;
        await putFullTopic(updated)

        const newList = topics.filter((item) =>
                item.id !== updated.id
        );

        const newCurrent = currentTopics.filter((item) =>
                item.id === updated.id
        );
        setTopics(newList);
        setCurrentTopics(newCurrent);
    }

    return (
            <div className={"overflow-hidden"}>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        area={"Schritt 2: Formulierung von IROs"}
                        currentProgress={currentProgress}
                        setShowLex={setShowLex}
                />
                <div className="flex flex-col items-center pt-5 h-[85vh]">
                    <AreaHeader area={area} setArea={setArea}/>
                    <IROView topics={currentTopics} deleteTopic={removeTopic} currentProgress={currentProgress}
                             setCurrentProgress={setCurrentProgress} totalProgress={totalProgress}
                             setTotalProgress={setTotalProgress}/>
                </div>
            </div>
    )
}