import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {deleteTopic, putFullTopic} from "@/api/topics";
import './ChoiceList.css';
import {deleteAllIROs} from "@/api/iros";
import {deleteKPIRatings} from "@/api/kpis";
import {ConfirmationDialogue} from "@/components/Popup/ConfirmationDialogue";
import {keycloak} from "@/auth/keycloak";
import {resetThreshold} from "@/api/matrix";

export const ChoiceList = (props: any) => {
    let [sortedTopics, setSortedTopics] = useState<full_topic[]>([]);
    const [isDialogueOpen, setIsDialogueOpen] = useState(false);

    useEffect(() => {
        sortTopics();
    }, [props.topics]);

    function sortTopics() {
        if (props.topics !== null)
            setSortedTopics(
                    props.topics.sort(function (a: full_topic, b: full_topic) {
                        // @ts-ignore
                        return a.status > b.status;
                    })
            );
    }

    async function resetChoice(topic: full_topic) {
        let updated: full_topic = topic;
        updated.status = null;
        updated.comment = "";
        await putFullTopic(updated,keycloak.token ?? '')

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
        let newList = props.topics;

        for (const topic of props.topics) {
            if (topic.SubTopic === null && topic.SubSubTopic === null) { // custom topics don't have subtopics
                await deleteTopic(topic.id, keycloak.token ?? '');
                newList = newList.filter((item: full_topic) => item.id !== topic.id);
                continue;
            }

            if (topic.status !== null) {
                await resetChoice(topic);
            }
        }

        props.setTopics(newList);
        await deleteAllIROs(keycloak.token ?? '');
        await deleteKPIRatings(keycloak.token ?? '');
        await deleteAllIROs(keycloak.token ?? '');
        await deleteKPIRatings(keycloak.token ?? '');
        await resetThreshold(keycloak.token ?? '');
    }

    if (sortedTopics !== null)
        return (
                <div className={"choice-list"}>
                    <a className="m-15">Aktuelle Themenliste:</a>
                    <div className="overflow-auto grow">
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
                                                title={item.comment ?? undefined}
                                        >
                                            {item.Topic.name}{cur_topic !== null ? ":" : ""} {cur_topic?.name}
                                        </li>
                                );
                            })}
                        </ul>
                    </div>
                    <button onClick={() => setIsDialogueOpen(true)} className="mb-5 mt-5">
                        Datenbank zurücksetzen
                    </button>

                    <ConfirmationDialogue
                            isOpen={isDialogueOpen}
                            message="Dies wird alle Ihre Themenauswahlen, IROs und IRO Bewertungen löschen. Möchten Sie fortfahren?"
                            onConfirm={resetAllChoices}
                            onCancel={() => setIsDialogueOpen(false)}
                    />
                </div>
        );
}