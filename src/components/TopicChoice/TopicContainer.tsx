'use client';

import React, {useEffect} from "react";
import {getTopics, putFullTopic} from "@/api/topics";
import {NO, YES} from "@/constants/topic_status";
import {keycloak} from "@/auth/keycloak";
import {useTopicContext} from "@/providers/TopicContextProvider";
import {full_topic, TopicType} from "@/types/topic";
import {DefaultView} from "@/components/TopicChoice/DefaultView/DefaultView";
import {VSMEView} from "@/components/TopicChoice/VSMEView/VSMEView";
import NavButtons from "@/components/NavButtons/NavButtons";
import {useApiCall} from "@/hooks/useApiCall";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

const TopicContainer = () => {
    const {done, setDone, topicLevel} = useTopicContext();
    const call = useApiCall();

    const {status, data: topics, setData: setTopics, reload} = useAsyncData(async () => {
        const res = await getTopics(keycloak.token ?? '');
        if (!res.ok) return res;

        const filtered = res.data.filter((topic) => {
            if (topic.type === topicLevel)
                return true;
            if (topicLevel === TopicType.VSME_EXTRA && topic.type === TopicType.VSME_BASE ||
                    (topicLevel === TopicType.VSME_EXTRA || topicLevel === TopicType.VSME_BASE) && topic.type === TopicType.VSME_CUSTOM)
                return true;
            return false;
        });

        return {ok: true as const, data: filtered};
    });

    useEffect(() => {
        if (!topics) return;

        if (topicLevel !== TopicType.ESRS) {
            setDone(true);
            return;
        }

        const unranked = topics.filter(
                (item: any) => item.status !== YES && item.status !== NO
        );

        setDone(unranked.length === 0);
    }, [topics]);

    const updateTopic = async (
            topic: full_topic,
            status: number | null,
            comment: string,
            supplyChain: string
    ) => {
        const updated = {...topic, status, comment, supply_chain: supplyChain};
        const res = await call(() => putFullTopic(updated, keycloak.token ?? ''), 'Thema aktualisieren');
        if (!res.ok) return;

        const newList = topics?.map((item: any) =>
                item.id === topic.id ? updated : item
        );
        setTopics(newList ?? []);
    };

    const renderContent = () => {
        if (!topics) return null;

        return topicLevel === TopicType.ESRS ? (
                <DefaultView topics={topics} setTopics={setTopics} updateTopic={updateTopic}/>
        ) : (
                <VSMEView topics={topics} setTopics={setTopics} updateTopic={updateTopic}/>
        );
    };

    return (
            <div className={"h-[85vh] flex flex-col"}>
                <DataState status={status} onRetry={reload}>
                    {status === 'ready' && topics ? renderContent() : null}
                </DataState>

                <div className={"mt-auto"}>
                    <NavButtons prevUrl={"/business-analysis"} nextUrl={"/iros"}/>
                </div>
            </div>
    );
};

export default TopicContainer;
