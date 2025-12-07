'use client';

import React, {useEffect, useState} from "react";
import {getTopics, putFullTopic} from "@/api/topics";
import {NO, YES} from "@/constants/topic_status";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import {useTopicContext} from "@/app/topics/context";
import {full_topic, TopicType} from "@/types/topic";
import {DefaultView} from "@/components/TopicChoice/DefaultView/DefaultView";
import {VSMEView} from "@/components/TopicChoice/VSMEView/VSMEView";
import NavButtons from "@/components/NavButtons/NavButtons";

type TopicContainerProps = {
    currentProgress: number;
    setCurrentProgress: (value: number) => void;
    totalProgress: number;
    setTotalProgress: (value: number) => void;
};

const TopicContainer: React.FC<TopicContainerProps> = ({
                                                           currentProgress,
                                                           setCurrentProgress,
                                                           totalProgress,
                                                           setTotalProgress
                                                       }) => {
    const [topics, setTopics] = useState<full_topic[] | null>(null);
    const {done, setDone, topicLevel} = useTopicContext();

    useEffect(() => {
        getTopics(keycloak.token ?? '')
                .then((r) => {
                    setTopics(r.filter((topic) => {
                        if (topic.type === topicLevel)
                            return true;
                        if (topicLevel === TopicType.VSME_EXTRA && topic.type === TopicType.VSME_BASE ||
                                (topicLevel === TopicType.VSME_EXTRA || topicLevel === TopicType.VSME_BASE) && topic.type === TopicType.VSME_CUSTOM)
                            return true;
                    }))
                });
    }, []);

    useEffect(() => {
        getProgress("topic", keycloak.token ?? '').then((r: progress) => {
            setCurrentProgress(r.current);
            setTotalProgress(r.total);
        });
    }, [topics]);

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
        await putFullTopic(updated, keycloak.token ?? '');

        const newList = topics?.map((item: any) =>
                item.id === topic.id ? updated : item
        );
        setTopics(newList ?? []);
    };

    if (!topics) return null;

    return (
            <div className={"h-[85vh] flex flex-col"}>
                {
                    topicLevel === TopicType.ESRS ? (
                            <DefaultView topics={topics} setTopics={setTopics} updateTopic={updateTopic}/>
                    ) : (
                            <VSMEView topics={topics} setTopics={setTopics} updateTopic={updateTopic}/>
                    )
                }

                {
                        done && (
                                <div className={"mt-auto"}>
                                    <NavButtons prevUrl={"/"} nextUrl={"/iros"} disablePrevious={true}/>
                                </div>
                        )
                }
            </div>
    );
};

export default TopicContainer;
