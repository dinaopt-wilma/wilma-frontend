'use client'
import React, {useEffect, useState} from "react";
import {getChosenTopics, putFullTopic} from "@/api/topics";
import {NO} from "@/constants/topic_status";
import {IROView} from "@/components/IROs/IROView/IROView";
import AreaHeader, {Area} from "@/components/AreaHeader/AreaHeader";
import {keycloak} from "@/auth/keycloak";
import {full_topic} from "@/types/topic";
import {sortTopics} from "@/util/sort";
import {useApiCall} from "@/hooks/useApiCall";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

export default function IROPage() {
    const [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);

    const [area, setArea] = useState<Area>('E');

    const [currentProgress, setCurrentProgress] = useState(0);
    const [totalProgress, setTotalProgress] = useState(0);

    const call = useApiCall();

    const {status, data: topics, setData: setTopics, reload} = useAsyncData(async () => {
        const res = await getChosenTopics(keycloak.token ?? '');
        if (!res.ok) return res;
        return {ok: true as const, data: sortTopics(res.data)};
    });

    useEffect(() => {
        if (!topics) return;
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [area, topics]);

    if (status !== 'ready' || !topics) {
        return <DataState status={status} onRetry={reload}>{null}</DataState>;
    }

    async function removeTopic(topic: full_topic) {
        let updated = topic;
        updated.status = NO;

        const res = await call(() => putFullTopic(updated, keycloak.token ?? ''), 'Thema entfernen');
        if (!res.ok) return;

        const newList = topics!.filter((item) =>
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
