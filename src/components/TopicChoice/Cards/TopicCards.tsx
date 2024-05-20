import React, {useEffect, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faQuestion, faXmark} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import './TopicCards.css';

const TOPIC_NUM = 5;

export const TopicCards = (props: any) => {
    let [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);

    useEffect(() => {
        updateTopics();
    }, []);

    useEffect(() => {
        if (currentTopics !== null && currentTopics.length === 0)
            updateTopics();
    }, [currentTopics]);


    function updateTopics() {
        let possibleTopics = props.topics.filter((topic: full_topic) => {
            let cur_topic: sub_topic | sub_sub_topic = topic.SubSubTopic !== null ? topic.SubSubTopic : topic.SubTopic;
            if (cur_topic.status !== YES && cur_topic.status !== NO)
                return topic;
        });

        if (possibleTopics.length <= TOPIC_NUM) {
            possibleTopics = props.topics.filter((topic: full_topic) => {
                let cur_topic: sub_topic | sub_sub_topic = topic.SubSubTopic !== null ? topic.SubSubTopic : topic.SubTopic;
                if (cur_topic.status !== NO && cur_topic.status !== YES && cur_topic.status !== MAYBE)
                    return topic;
            });

            if (possibleTopics.length === 0) {
                possibleTopics = props.topics.filter((topic: full_topic) => {
                    let cur_topic: sub_topic | sub_sub_topic = topic.SubSubTopic !== null ? topic.SubSubTopic : topic.SubTopic;
                    if (cur_topic.status === MAYBE)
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
        setCurrentTopics(topics);
    }

    function updateTopic(topic: full_topic, status: number) {
        props.updateTopic(topic, status);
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
                                        <b>{item.Topic.name}:</b> <br/>
                                        {cur_topic.name}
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
            </div>
        );
}