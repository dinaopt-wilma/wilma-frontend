'use client'
import {Header} from "@/components/Header/Header";
import React, {useEffect, useState} from "react";
import {getChosenTopics, putFullTopic} from "@/api/topics";
import {NO} from "@/constants/topic_status";
import {IROView} from "@/components/IROs/IROView/IROView";
import styles from "./styles/iros.module.css";

type Area = 'E' | 'S' | 'G';

export default function IROPage() {
    const [topics, setTopics] = useState<full_topic[]>([]);
    let [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);

    let [area, setArea] = useState<Area>('E');

    useEffect(() => {
        getChosenTopics().then(r => setTopics(r));
    }, []);

    useEffect(() => {
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [area]);

    useEffect(() => {
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [topics]);


    async function removeTopic(topic: full_topic) {
        let updated = topic;

        updated.status = NO;
        await putFullTopic(updated)

        const newList = topics.filter((item) =>
                item.id !== updated.id
        );

        const newCurrent = currentTopics.filter((item) =>
                item.id === updated.id
        );
        setTopics(newList);
        setCurrentTopics(newCurrent);
    }

    return (
            <div className={"overflow-hidden"}>
                <Header area={"IROs"}/>
                <div className="flex flex-col items-center pt-5 h-[85vh]">
                    <div className={"iro-header"}>
                        <button
                                className={area === 'E' ? styles.active : undefined}
                                onClick={() => setArea('E')}
                                style={{width: "200px"}}
                        >
                            <b>E</b>nvironment (<b>E</b>)
                        </button>
                        <button
                                className={area === 'S' ? styles.active : undefined}
                                onClick={() => setArea('S')}
                                style={{width: "200px"}}
                        >
                            <b>S</b>ocial (<b>S</b>)
                        </button>
                        <button
                                className={area === 'G' ? styles.active : undefined}
                                onClick={() => setArea('G')}
                                style={{width: "200px"}}
                        >
                            <b>G</b>overnance (<b>G</b>)
                        </button>
                    </div>
                    <IROView topics={currentTopics} deleteTopic={removeTopic}/>
                </div>
            </div>
    )
}