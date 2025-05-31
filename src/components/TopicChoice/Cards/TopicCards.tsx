import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import Image from "next/image";
import './TopicCards.css';
import {ListItem} from "@/components/TopicChoice/ListItem";

const TOPIC_NUM = 5;

export const TopicCards = (props: any) => {
    let [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);
    let [comments, setComments] = useState<string[]>(["", "", "", "", ""]);

    useEffect(() => {
        updateTopics();
    }, []);

    useEffect(() => {
        if (currentTopics !== null && currentTopics.length === 0)
            updateTopics();
    }, [currentTopics]);


    function updateTopics() {
        let possibleTopics = props.topics.filter((topic: full_topic) => {
            if (topic.status !== YES && topic.status !== NO)
                return topic;
        });

        if (possibleTopics.length <= TOPIC_NUM) {
            possibleTopics = props.topics.filter((topic: full_topic) => {
                if (topic.status !== NO && topic.status !== YES && topic.status !== MAYBE)
                    return topic;
            });

            if (possibleTopics.length === 0) {
                possibleTopics = props.topics.filter((topic: full_topic) => {
                    if (topic.status === MAYBE)
                        return topic;
                });
            }
        }

        let tmp = possibleTopics;
        let topics = tmp;

        if (topics.length >= TOPIC_NUM) {
            topics = Array.from({length: TOPIC_NUM},
                    () => {
                        let index = Math.floor(Math.random() * possibleTopics.length);
                        let topic = tmp[index];
                        tmp.splice(index, 1);
                        return topic;
                    });
        }
        let currentComments: string[] = [];

        topics.forEach((topic: full_topic) => {
            if (topic.comment !== null)
                currentComments.push(topic.comment);
            else
                currentComments.push("");
        });

        setCurrentTopics(topics);
        setComments(currentComments);
    }

    function updateTopic(topic: full_topic, status: number | null, comment: string | null, supply_chain: string | null) {
        props.updateTopic(topic, status, comment,supply_chain);
        if (status !== null)
            setCurrentTopics(currentTopics.filter((item: full_topic) => {
                return topic.id !== item.id;
            }));
    }

    if (currentTopics !== null)
        return (
                <div>
                    <div className={"topic-cards"}>
                        {
                            props.showWilma ?
                                    <div className={"wilma"}>
                                        <Image
                                                src="/images/wilma/thumbs_up.png"
                                                alt="wilma_thumb"
                                                height={256}
                                                width={256}
                                        />
                                    </div>
                                    : null
                        }
                        <ul style={{listStyleType: "none"}}>
                            {currentTopics.map((item: full_topic) => {
                                return (
                                    <ListItem
                                            key={item.id}
                                            showMaybe={true}
                                            item={item}
                                            updateTopic={updateTopic}
                                    />
                                );
                            })}
                        </ul>
                    </div>
                </div>
        );
}