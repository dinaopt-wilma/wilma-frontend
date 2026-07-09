import {full_topic} from "@/types/topic";
import Image from "next/image";
import {CustomTopics} from "@/components/TopicChoice/CustomTopic/CustomTopics";
import {TopicTree} from "@/components/TopicChoice/Tree/TopicTree";
import {TopicCards} from "@/components/TopicChoice/Cards/TopicCards";
import React, {useEffect, useRef, useState} from "react";
import {useTopicContext} from "@/providers/TopicContextProvider";
import {ChoiceList} from "@/components/TopicChoice/Sidebar/ChoiceList";
import "./DefaultView.css";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {FocusOverview} from "@/components/FocusOverview/FocusOverview";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

interface DefaultViewProps {
    topics: full_topic[];
    setTopics: (topics: full_topic[]) => void;
    updateTopic: (topic: full_topic, status: number | null, comment: string, supplyChain: string) => void;
}

export const DefaultView = ({topics, setTopics, updateTopic}: DefaultViewProps) => {
    const [list, setList] = useState(true);

    const [message, setMessage] = useState("");
    const [prevPercentage, setPrevPercentage] = useState(100);

    const {done} = useTopicContext();

    const {status: progressStatus, data: progress, reload: reloadProgress} = useAsyncData(
            () => getProgress("topic", keycloak.token ?? '')
    );

    const isFirstProgressLoad = useRef(true);
    useEffect(() => {
        if (isFirstProgressLoad.current) {
            isFirstProgressLoad.current = false;
            return;
        }
        reloadProgress();
    }, [topics]);

    useEffect(() => {
        if (!progress) return;

        const percentage = (progress.current / progress.total) * 100;

        switch (true) {
            case prevPercentage < 25:
                if (percentage >= 25) setMessage("Weiter so!");
                break;
            case prevPercentage < 50:
                if (percentage >= 50) setMessage("Halbzeit!");
                break;
            case prevPercentage < 75:
                if (percentage >= 75) setMessage("Fast geschafft!");
                break;
        }

        setPrevPercentage(percentage);
    }, [progress]);

    useEffect(() => {
        console.log(message);
        if (message !== "") setTimeout(() => setMessage(""), 1250);
    }, [message]);

    return (
            <div className={"topics-wrapper"}>
                <div className={"topics-main"}>
                    {message !== "" && (
                            <div className={"topics-motivation"}>
                                <Image src={"/images/wilma/thumbs_up.png"} alt={"Wilma Idea"} width={250} height={250}/>
                                {message}
                            </div>
                    )}
                    {done ? (
                            <div className={"flex flex-col items-center w-full h-full"}>
                                <Image
                                        src="/images/wilma/thumbs_up.png"
                                        alt="wilma thumbs"
                                        width={250}
                                        height={250}
                                />
                                <FocusOverview topics={topics}/>
                                <p className={"text-center"}>
                                    Sie haben alle Themen erfolgreich bewertet. <br/>
                                    Sie können jetzt eigene Themen hinzufügen/löschen oder mit den weiteren
                                    Schritten fortfahren.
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
                                {list ? (
                                        <TopicTree
                                                topics={topics}
                                                updateTopic={updateTopic}
                                        />
                                ) : (
                                        <TopicCards
                                                topics={topics}
                                                updateTopic={updateTopic}
                                        />
                                )}
                            </div>
                    )
                    }
                </div>
                <div className={"results-container"}>
                    <div className={"results"}>
                        <DataState status={progressStatus} onRetry={reloadProgress}>
                            {progressStatus === 'ready' && progress ? (
                                    <ProgressBar current={progress.current} total={progress.total}/>
                            ) : null}
                        </DataState>
                        <ChoiceList topics={topics} setTopics={setTopics}/>
                    </div>
                </div>
            </div>
    )
}