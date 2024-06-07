import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {putSubSubTopic, putSubTopic} from "@/utils/backend_connections/topics";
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
                    return topic_a.status > topic_b.status;
                })
            )
    }

    async function resetChoice(topic: full_topic) {
        let updated: full_topic = topic;
        if (updated.SubSubTopic !== null) {
            updated.SubSubTopic.status = null;
            await putSubSubTopic(updated.SubSubTopic);
        } else {
            updated.SubTopic.status = null;
            await putSubTopic(updated.SubTopic);
        }

        const newList = props.topics.map((item: full_topic) => {
            if (item.id === topic.id) {
                return updated;
            }
            return item;
        });

        props.setTopics(newList);
    }

    function getTopicClass(topic: full_topic) {
        let cur_topic: sub_topic | sub_sub_topic = topic.SubSubTopic !== null ? topic.SubSubTopic : topic.SubTopic;
        if (cur_topic.status === YES)
            return "topic-yes";
        if (cur_topic.status === NO)
            return "topic-no";
        if (cur_topic.status === MAYBE)
            return "topic-maybe";
    }

    async function resetAllChoices() {
        for (const topic of props.topics) {
            if (topic.SubSubTopic !== null && topic.SubSubTopic.status !== null) {
                await resetChoice(topic);
            } else if (topic.SubSubTopic === null && topic.SubTopic.status !== null) {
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
                            if (cur_topic.status === null)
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