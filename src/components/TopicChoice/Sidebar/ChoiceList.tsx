import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {putFullTopic} from "@/utils/backend_connections/topics";
import './ChoiceList.css';

export const ChoiceList = (props: any) => {
    let [sortedTopics, setSortedTopics] = useState<full_topic[]>([]);

    useEffect(() => {
        sortTopics();
    }, [props.topics]);

    function sortTopics() {
        if (props.topics !== null)
            setSortedTopics(
                props.topics.sort(function (a: full_topic, b: full_topic) {
                    let topic_a: sub_topic | sub_sub_topic = a.SubSubTopic !== null ? a.SubSubTopic : a.SubTopic;
                    let topic_b: sub_topic | sub_sub_topic = b.SubSubTopic !== null ? b.SubSubTopic : b.SubTopic;
                    // @ts-ignore
                    return a.status > b.status;
                })
            )
    }

    async function resetChoice(topic: full_topic) {
        let updated: full_topic = topic;
        updated.status = null;
        await putFullTopic(updated)

        const newList = props.topics.map((item: full_topic) => {
            if (item.id === topic.id) {
                return updated;
            }
            return item;
        });

        props.setTopics(newList);
    }

    function getTopicClass(topic: full_topic) {
        if (topic.status === YES)
            return "topic-yes";
        if (topic.status === NO)
            return "topic-no";
        if (topic.status === MAYBE)
            return "topic-maybe";
    }

    async function resetAllChoices() {
        for (const topic of props.topics) {
            if (topic.status !== null) {
                await resetChoice(topic);
            }
        }
    }

    if (sortedTopics !== null)
        return (
            <div className={"choice-list"}>
                <a className="m-15">Aktuelle Themenliste:</a>
                <div className="overflow-scroll grow">
                    <ul className="ml-35">
                        {sortedTopics.map((item: full_topic, index: number) => {
                            let cur_topic: sub_topic | sub_sub_topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic;
                            if (item.status === null)
                                return null;
                            return (
                                <li
                                    className={getTopicClass(item)}
                                    key={index}
                                    onClick={() => resetChoice(item)}
                                >
                                    {item.Topic.name}: {cur_topic.name}
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <button onClick={resetAllChoices} className="mb-10 mt-10">
                    Themenliste zurücksetzen
                </button>
            </div>
        );
}