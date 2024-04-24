import React, {useEffect, useState} from "react";
import './TopicCards.css';
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faQuestion, faXmark} from "@fortawesome/free-solid-svg-icons";
import {putTopic} from "@/utils/backend_connections";
import Image from "next/image";
import Link from "next/link";

const TOPIC_NUM = 5;

export const TopicCards = (props: any) => {
    let [currentTopics, setCurrentTopics] = useState<topic[]>([]);

    useEffect(() => {
        updateTopics();
    }, []);

    useEffect(() => {
        if (currentTopics !== null && currentTopics.length === 0)
            updateTopics();
    }, [currentTopics]);

    async function updateTopic(topic: topic, status: number) {
        let updated: topic = topic;
        updated.status = status;

        await putTopic(updated);

        const newList = props.topics.map((item: topic) => {
            if (item.id === topic.id) {
                return updated;
            }
            return item;
        });

        setCurrentTopics(currentTopics.filter((item: topic) => item.id !== topic.id));
        props.setTopics(newList);
    }

    function updateTopics() {
        let possibleTopics = props.topics.filter((topic: topic) => {
            if (topic.status !== YES && topic.status !== NO)
                return topic;
        })

        if (possibleTopics.length <= TOPIC_NUM) {
            possibleTopics = props.topics.filter((topic: topic) => {
                if (topic.status !== NO && topic.status !== YES && topic.status !== MAYBE)
                    return topic;
            })

            if (possibleTopics.length === 0) {
                possibleTopics = props.topics.filter((topic: topic) => {
                    if (topic.status !== NO)
                        return topic;
                })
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
        setCurrentTopics(topics);
    }

    if (currentTopics !== null)
        return (
            <div>
                {props.done ?
                    <div className={"topic-cards"}>
                        <Link href={"/ranking"}>
                            Sie haben die Auswahl erfolgreich abgeschlossen.
                            Klicken Sie hier, um fortzufahren.
                        </Link>
                    </div> :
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
                            {currentTopics.map((item: topic) => {
                                return (
                                    <li key={item.id}>
                                        <div className={"topic-item"}>
                                            <b>{item.name}</b> <br/>
                                            {item.desc}
                                            <div className={"topic-responses"}>
                                                <button onClick={() => updateTopic(item, YES)} title={'Ja'}>
                                                    <FontAwesomeIcon icon={faCheck}/>
                                                </button>
                                                <button onClick={() => updateTopic(item, MAYBE)} title={'Vielleicht'}>
                                                    <FontAwesomeIcon icon={faQuestion}/>
                                                </button>
                                                <button onClick={() => updateTopic(item, NO)} title={'Nein'}>
                                                    <FontAwesomeIcon icon={faXmark}/>
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                }
            </div>
        );
}