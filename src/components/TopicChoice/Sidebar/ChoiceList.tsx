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
        if (!props.topics) return;

        const getTypeOrder = (code: string) => ({E: 0, S: 1, G: 2}[code[0]] ?? 3);
        const getCodeNumber = (code: string) => parseInt(code.slice(1)) || 0;

        setSortedTopics(
                props.topics.slice().sort((a: full_topic, b: full_topic) => {
                    // @ts-ignore
                    if (a.status !== b.status) return a.status > b.status ? 1 : -1;

                    const typeDiff = getTypeOrder(a.Topic.code) - getTypeOrder(b.Topic.code);
                    if (typeDiff !== 0) return typeDiff;

                    const codeDiff = getCodeNumber(a.Topic.code) - getCodeNumber(b.Topic.code);
                    if (codeDiff !== 0) return codeDiff;

                    const nameDiff = a.Topic.name.localeCompare(b.Topic.name);
                    if (nameDiff !== 0) return nameDiff;

                    const subA = a.SubTopic?.name || '';
                    const subB = b.SubTopic?.name || '';
                    const subDiff = subA.localeCompare(subB);
                    if (subDiff !== 0) return subDiff;

                    const subSubA = a.SubSubTopic?.name || '';
                    const subSubB = b.SubSubTopic?.name || '';
                    return subSubA.localeCompare(subSubB);
                })
        );
    }

    async function resetChoice(topic: full_topic, removeComments: boolean = false) {
        let updated: full_topic = topic;
        if (topic.status !== null) {
            updated.status = null;
        }
        if (removeComments) {
            updated.comment = null;
            updated.supply_chain = null;
        }
        if (topic.status !== null || removeComments) {
            await putFullTopic(updated, keycloak.token ?? '')

            const newList = props.topics.map((item: full_topic) => {
                if (item.id === topic.id) {
                    return updated;
                }
                return item;
            });

            props.setTopics(newList);
        }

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
            await resetChoice(topic, true);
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
                                            ({item.Topic.code}) {item.Topic.name}{cur_topic !== null ? ":" : ""} {cur_topic?.name}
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