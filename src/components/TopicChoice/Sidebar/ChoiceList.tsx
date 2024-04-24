import React, {useEffect, useState} from "react";
import './ChoiceList.css';
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {getTopics, putTopic} from "@/utils/backend_connections";

export const ChoiceList = (props: any) => {
    let [sortedTopics, setSortedTopics] = useState<topic[]>([]);

    useEffect(() => {
        sortTopics();
    }, [props.topics]);

    function sortTopics() {
        if (props.topics !== null)
            setSortedTopics(
                props.topics.sort(function (a: topic, b: topic) {
                    // @ts-ignore
                    return a.status > b.status;
                })
            )
    }

    async function resetChoice(topic: topic) {
        let updated: topic = topic;
        topic.status = null;
        await putTopic(updated);

        const newList = props.topics.map((item: topic) => {
            if (item.id === topic.id) {
                return updated;
            }
            return item;
        });

        props.setTopics(newList);
    }

    function getTopicClass(topic: topic) {
        if (topic.status === YES)
            return "topic-yes";
        if (topic.status === NO)
            return "topic-no";
        if (topic.status === MAYBE)
            return "topic-maybe";
        return "topic-none";
    }

    async function resetAllChoices() {
        for (const topic of props.topics) {
            await resetChoice(topic);
        }
        getTopics().then(r => props.setTopics(r.topics));
    }

    if (sortedTopics !== null)
        return (
            <div className={"choice-list"}>
                <a className="m-15">Aktuelle Themenliste:</a>
                <div className="overflow-scroll grow">
                    <ul className="ml-35">
                        {sortedTopics.map((item: topic) => {
                            return (
                                <li
                                    className={getTopicClass(item)}
                                    key={item.id}
                                    onClick={() => resetChoice(item)}
                                >
                                    {item.name}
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