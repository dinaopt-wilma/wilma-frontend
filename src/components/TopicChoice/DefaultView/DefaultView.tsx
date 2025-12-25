import {full_topic} from "@/types/topic";
import Image from "next/image";
import {CustomTopics} from "@/components/TopicChoice/CustomTopic/CustomTopics";
import {TopicTree} from "@/components/TopicChoice/Tree/TopicTree";
import {TopicCards} from "@/components/TopicChoice/Cards/TopicCards";
import React, {useEffect, useState} from "react";
import {useTopicContext} from "@/app/topics/context";
import {ChoiceList} from "@/components/TopicChoice/Sidebar/ChoiceList";
import {Statistics} from "@/components/TopicChoice/Sidebar/Statistics";
import "./DefaultView.css";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import ProgressBar from "@/components/ProgressBar/ProgressBar";

interface DefaultViewProps {
    topics: full_topic[];
    setTopics: (topics: full_topic[]) => void;
    updateTopic: (topic: full_topic, status: number | null, comment: string, supplyChain: string) => void;
}

export const DefaultView = ({topics, setTopics, updateTopic}: DefaultViewProps) => {
    const [list, setList] = useState(true);
    const [showStatistics, setShowStatistics] = useState(false);

    const [currentProgress, setCurrentProgress] = useState(0);
    const [totalProgress, setTotalProgress] = useState(0);

    const {done} = useTopicContext();

    useEffect(() => {
        getProgress("topic", keycloak.token ?? '').then((r: progress) => {
            setCurrentProgress(r.current);
            setTotalProgress(r.total);
        });
    }, [topics]);

    return (
            <div className={"topics-wrapper"}>
                <div className={"topics-main"}>
                    {
                        done ? (
                                <div className={"flex flex-col items-center w-full h-full"}>
                                    <Image
                                            src="/images/wilma/thumbs_up.png"
                                            alt="wilma thumbs"
                                            width={250}
                                            height={250}
                                    />
                                    <p>
                                        Sie haben alle Themen erfolgreich bewertet. Sie können jetzt eigene Themen
                                        hinzufügen/löschen oder mit der Analyse fortfahren.
                                    </p>
                                    <CustomTopics topics={topics} setTopics={setTopics}/>
                                </div>
                        ) : (
                                <div>
                                    <div className={"method-choice"}>
                                        <button
                                                className={list ? 'active' : undefined}
                                                onClick={() => setList(true)}
                                                id={"method-choice-list"}
                                        >
                                            Liste
                                        </button>
                                        <button
                                                className={!list ? 'active' : undefined}
                                                onClick={() => setList(false)}
                                                id={"method-choice-voting"}
                                        >
                                            Voting
                                        </button>
                                    </div>
                                    {
                                        list ? (
                                                <TopicTree
                                                        topics={topics}
                                                        updateTopic={updateTopic}
                                                />
                                        ) : (
                                                <TopicCards
                                                        topics={topics}
                                                        updateTopic={updateTopic}
                                                />
                                        )
                                    }
                                </div>
                        )
                    }
                </div>
                <div className={"results-container"}>
                    <div className={"results"}>
                        <ProgressBar current={currentProgress} total={totalProgress}/>
                        <ChoiceList topics={topics} setTopics={setTopics}/>
                        <div className={"plot-wrapper"}>
                            <button
                                    onClick={() => setShowStatistics(!showStatistics)}
                                    className={"mt-[10px]"}
                            >
                                Fokus {showStatistics ? 'ausblenden' : 'einblenden'}
                            </button>
                            {showStatistics && <Statistics topics={topics}/>}
                        </div>
                    </div>
                </div>
            </div>
    )
}