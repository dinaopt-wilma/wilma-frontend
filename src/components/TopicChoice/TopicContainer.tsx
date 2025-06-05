'use client';

import React, {useEffect, useState} from "react";
import ReactJoyride, {CallBackProps, STATUS} from "react-joyride";
import {TopicTree} from "@/components/TopicChoice/Tree/TopicTree";
import {ChoiceList} from "@/components/TopicChoice/Sidebar/ChoiceList";
import {joyrideState} from "@/app/topics/JoyrideSteps";
import {Statistics} from "@/components/TopicChoice/Sidebar/Statistics";
import {TopicCards} from "@/components/TopicChoice/Cards/TopicCards";
import {getTopics, putFullTopic} from "@/api/topics";
import {NO, YES} from "@/constants/topic_status";
import Image from "next/image";
import '@/components/TopicChoice/TopicContainer.css';
import {CustomTopics} from "@/components/TopicChoice/CustomTopic/CustomTopics";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import NavButtons from "@/components/NavButtons/NavButtons";
import {keycloak} from "@/auth/keycloak";

type TopicContainerProps = {
    currentProgress: number;
    setCurrentProgress: (value: number) => void;
    totalProgress: number;
    setTotalProgress: (value: number) => void;
};

const TopicContainer: React.FC<TopicContainerProps> = ({
                                                           currentProgress,
                                                           setCurrentProgress,
                                                           totalProgress,
                                                           setTotalProgress
                                                       }) => {
    const [topics, setTopics] = useState<full_topic[] | null>(null);
    const [tutorial, setTutorial] = useState(true);
    const [showStatistics, setShowStatistics] = useState(true);
    const [list, setList] = useState(true);
    const [done, setDone] = useState(false);

    useEffect(() => {
        getTopics(keycloak.token ?? '').then((r) => {
            setTopics(r);
            const unranked = r.filter(
                    (item: any) => item.status !== YES && item.status !== NO
            );
            if (unranked.length === 0) setTutorial(false);
        });
    }, []);

    useEffect(() => {
        getProgress("topic", keycloak.token ?? '').then((r: progress) => {
            setCurrentProgress(r.current);
            setTotalProgress(r.total);
        });
    }, [topics]);

    useEffect(() => {
        if (!topics) return;

        const unranked = topics.filter(
                (item: any) => item.status !== YES && item.status !== NO
        );

        setDone(unranked.length === 0);
    }, [topics]);

    const updateTopic = async (
            topic: full_topic,
            status: number,
            comment: string,
            supplyChain: string
    ) => {
        const updated = {...topic, status, comment, supply_chain: supplyChain};
        await putFullTopic(updated, keycloak.token ?? '');

        const newList = topics?.map((item: any) =>
                item.id === topic.id ? updated : item
        );
        setTopics(newList ?? []);
    };

    const handleJoyrideCallback = (data: CallBackProps) => {
        // @ts-ignore
        if ([STATUS.FINISHED, STATUS.SKIPPED].includes(data.status)) {
            setTutorial(false);
        }
    };

    if (!topics) return null;

    return (
            <div className="max-h-full">
                <ReactJoyride
                        // @ts-ignore
                        steps={joyrideState.steps}
                        callback={handleJoyrideCallback}
                        disableScrolling
                        run={tutorial}
                        scrollToFirstStep
                        continuous
                        showSkipButton
                        styles={{
                            options: {
                                primaryColor: 'var(--wilma-green)',
                                zIndex: 99999,
                            },
                        }}
                />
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
                                        <div className={"w-full flex justify-center mb-10"}>
                                            <NavButtons
                                                    currProg={currentProgress}
                                                    totalProg={totalProgress}
                                                    prevUrl="/"
                                                    nextUrl="/iros"
                                                    disablePrevious
                                            />
                                        </div>
                                    </div>
                            ) : (
                                    <div>
                                        <div className={"method-choice"}>
                                            <button
                                                    className={list ? 'active' : undefined}
                                                    onClick={() => setList(true)}
                                            >
                                                Liste
                                            </button>
                                            <button
                                                    className={!list ? 'active' : undefined}
                                                    onClick={() => setList(false)}
                                            >
                                                Voting
                                            </button>
                                        </div>
                                        {
                                            list ? (
                                                    <TopicTree
                                                            topics={topics}
                                                            updateTopic={updateTopic}
                                                            showWilma={tutorial}
                                                    />
                                            ) : (
                                                    <TopicCards
                                                            topics={topics}
                                                            updateTopic={updateTopic}
                                                            showWilma={tutorial}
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
            </div>
    );
};

export default TopicContainer;
