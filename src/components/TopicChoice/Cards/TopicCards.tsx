import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faQuestion, faXmark} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import './TopicCards.css';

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

    function updateTopic(topic: full_topic, status: number | null, comment: string | null) {
        props.updateTopic(topic, status, comment);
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
                            {currentTopics.map((item: full_topic, index: number) => {
                                let cur_topic: sub_topic | sub_sub_topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic;
                                return (
                                        <li key={index}>
                                            <div className={"topic-item"}>
                                                <div className={"pt-2"}>
                                                    <b>{item.Topic.name}{cur_topic ? ":" : ""}</b> <br/>
                                                    {cur_topic?.name} <br/>
                                                </div>
                                                <div className={"flex flex-col justify-end mt-4"}>
                                                    <input
                                                            value={comments[index] !== "" ? comments[index] : undefined}
                                                            placeholder={"Kommentar (optional)"}
                                                            onChange={(e) => {
                                                                let newComments = [...comments]
                                                                newComments[index] = e.target.value;
                                                                setComments(newComments);
                                                            }}
                                                            type={"text"}
                                                            onBlur={() => {
                                                                if (comments[index] !== "") {
                                                                    updateTopic(item, item.status, comments[index]);
                                                                }
                                                            }}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter') {
                                                                    if (comments[index] !== "") {
                                                                        updateTopic(item, item.status, comments[index]);
                                                                    }
                                                                }
                                                            }}
                                                    />

                                                    <div className={"topic-responses"}>
                                                        <button onClick={() => updateTopic(item, YES, comments[index])}
                                                                title={'Ja'}>
                                                            <FontAwesomeIcon icon={faCheck}/>
                                                        </button>
                                                        <button onClick={() => updateTopic(item, MAYBE, comments[index])}
                                                                title={'Vielleicht'}>
                                                            <FontAwesomeIcon icon={faQuestion}/>
                                                        </button>
                                                        <button onClick={() => updateTopic(item, NO, comments[index])}
                                                                title={'Nein'}>
                                                            <FontAwesomeIcon icon={faXmark}/>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
        );
}