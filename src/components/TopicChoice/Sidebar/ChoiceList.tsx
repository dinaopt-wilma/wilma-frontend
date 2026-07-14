import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {deleteTopic, putFullTopic} from "@/api/topics";
import './ChoiceList.css';
import {deleteAllIROs} from "@/api/iros";
import {ConfirmationDialogue} from "@/components/Popup/ConfirmationDialogue";
import {keycloak} from "@/auth/keycloak";
import {resetThreshold} from "@/api/matrix";
import {full_topic, sub_sub_topic, sub_topic} from "@/types/topic";
import {compareTopicCodes} from "@/util/sort";
import {useApiCall} from "@/hooks/useApiCall";

export const ChoiceList = (props: any) => {
    const [sortedTopics, setSortedTopics] = useState<full_topic[]>([]);
    const [isDialogueOpen, setIsDialogueOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const call = useApiCall();

    useEffect(() => {
        sortTopics();
    }, [props.topics]);

    function sortTopics(): void {
        if (!props.topics) return;

        setSortedTopics(
                props.topics.slice().sort((a: full_topic, b: full_topic): number => {
                    // @ts-ignore
                    if (a.status !== b.status) return a.status > b.status ? 1 : -1;

                    const codeDiff = compareTopicCodes(a.Topic.code, b.Topic.code);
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

    function getFilteredTopics(): full_topic[] {
        if (!searchTerm.trim()) return sortedTopics;

        return sortedTopics.filter((item: full_topic) => {
            const topicName = item.Topic.name.toLowerCase();
            const topicCode = item.Topic.code.toLowerCase();
            const subTopicName = item.SubTopic?.name?.toLowerCase() || '';
            const subSubTopicName = item.SubSubTopic?.name?.toLowerCase() || '';
            const searchTermLower = searchTerm.toLowerCase();

            return topicName.includes(searchTermLower) ||
                    topicCode.includes(searchTermLower) ||
                    subTopicName.includes(searchTermLower) ||
                    subSubTopicName.includes(searchTermLower);
        });
    }

    async function resetChoice(topic: full_topic, removeComments: boolean = false): Promise<void> {
        let updated: full_topic = topic;
        updated.status = null;

        if (removeComments) {
            updated.comment = null;
            updated.supply_chain = null;
        }

        const res = await call(() => putFullTopic(updated, keycloak.token ?? ''), 'Auswahl zurücksetzen');
        if (!res.ok) return;

        const newList = props.topics.map((item: full_topic) => {
            if (item.id === topic.id) {
                return updated;
            }
            return item;
        });

        props.setTopics(newList);
    }

    function getTopicClass(topic: full_topic): string | undefined {
        if (topic.status === YES)
            return "topic-yes";
        if (topic.status === NO)
            return "topic-no";
        if (topic.status === MAYBE)
            return "topic-maybe";
    }

    async function resetAllChoices(): Promise<void> {
        let newList = props.topics;

        for (const topic of props.topics) {
            if (topic.SubTopic === null && topic.SubSubTopic === null) { // custom topics don't have subtopics
                const res = await call(() => deleteTopic(topic.id, keycloak.token ?? ''), 'Thema löschen');
                if (!res.ok) continue;
                newList = newList.filter((item: full_topic) => item.id !== topic.id);
                continue;
            }
            await resetChoice(topic, true);
        }

        props.setTopics(newList);
        await call(() => deleteAllIROs(keycloak.token ?? ''), 'IROs löschen');
        await call(() => resetThreshold(keycloak.token ?? ''), 'Schwellenwert zurücksetzen');
    }

    if (sortedTopics === null) return null;

    return (
            <div className={"choice-list"}>
                <a className="m-15 pt-5">Aktuelle Themenliste:</a>
                <div className="search-container">
                    <input
                            type="text"
                            placeholder="Thema suchen..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                    />
                </div>
                <div className="choice-list-scroll overflow-auto grow">
                    <ul>
                        {getFilteredTopics().map((item: full_topic, index: number) => {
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
                        onConfirm={() => {
                            setIsDialogueOpen(false);
                            resetAllChoices();
                        }}
                        onCancel={() => setIsDialogueOpen(false)}
                />
            </div>
    );
}