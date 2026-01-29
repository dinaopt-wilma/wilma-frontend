'use client'
import React, {useEffect, useState} from "react";
import {getChosenTopics, putFullTopic} from "@/api/topics";
import {NO} from "@/constants/topic_status";
import {IROView} from "@/components/IROs/IROView/IROView";
import AreaHeader, {Area} from "@/components/AreaHeader/AreaHeader";
import {keycloak} from "@/auth/keycloak";
import {full_topic} from "@/types/topic";
import {sortTopics} from "@/util/sort";

export default function IROPage() {
    const [topics, setTopics] = useState<full_topic[]>([]);
    const [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);

    const [area, setArea] = useState<Area>('E');

    const [currentProgress, setCurrentProgress] = useState(0);
    const [totalProgress, setTotalProgress] = useState(0);


    useEffect(() => {
        getChosenTopics(keycloak.token ?? '').then(r => {
            setTopics(sortTopics(r));
        });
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

        await putFullTopic(updated, keycloak.token ?? '')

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
            <div className={"overflow-hidden h-full"}>
                <div className="flex flex-col items-center pt-5 h-full">
                    <AreaHeader area={area} setArea={setArea}/>
                    <IROView
                            topics={currentTopics}
                            deleteTopic={removeTopic}
                            currentProgress={currentProgress}
                            setCurrentProgress={setCurrentProgress}
                            totalProgress={totalProgress}
                            setTotalProgress={setTotalProgress}
                    />
                </div>
            </div>
    )
}