'use client';

import React, {useEffect, useState} from "react";
import ReactJoyride, {STATUS} from "react-joyride";
import {TopicTree} from "@/components/TopicChoice/Tree/TopicTree";
import {ChoiceList} from "@/components/TopicChoice/Sidebar/ChoiceList";
import {joyrideState} from "@/app/topics/JoyrideSteps";
import {Statistics} from "@/components/TopicChoice/Sidebar/Statistics";
import {TopicCards} from "@/components/TopicChoice/Cards/TopicCards";
import {getTopics, putFullTopic} from "@/api/topics";
import {NO, YES} from "@/constants/topic_status";
import Image from "next/image";
import Link from "next/link";
import '@/components/TopicChoice/TopicContainer.css';
import {CustomTopics} from "@/components/TopicChoice/CustomTopic/CustomTopics";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faForwardStep, faHouse} from "@fortawesome/free-solid-svg-icons";

function TopicContainer({currentProgress, setCurrentProgress, totalProgress, setTotalProgress}) {
    let [topics, setTopics] = useState(null);
    let [tutorial, setTutorial] = useState(true);
    let [showStatistics, setShowStatistics] = useState(true);
    let [list, setList] = useState(true);
    let [done, setDone] = useState(false);

    useEffect(() => {
        getTopics().then(r => {
            setTopics(r);
            const unrankedTopics = r.filter((item) => {
                if (item.status !== YES && item.status !== NO)
                    return item;
            });

            if (unrankedTopics.length === 0)
                setTutorial(false);
        });
    }, []);

    useEffect(() => {
        getProgress("topic").then(r => {
            setCurrentProgress(r.current)
            setTotalProgress(r.total)
        })
    }, [topics])

    useEffect(() => {
        if (topics === null)
            return;
        const unrankedTopics = topics.filter((item) => {
            if (item.status !== YES && item.status !== NO)
                return item;
        });

        if (unrankedTopics.length === 0)
            setDone(true);
        else if (done)
            setDone(false)
    }, [topics]);

    async function updateTopic(topic, status, comment, supplyChain) {
        let updated = topic;

        updated.status = status;
        updated.comment = comment;
        updated.supply_chain = supplyChain;
        await putFullTopic(updated)

        const newList = topics.map((item) => {
            if (topic.id === item.id) {
                return updated;
            }
            return item;
        });
        setTopics(newList);
    }

    function handleJoyrideCallback(data) {
        const {action, index, status, type} = data;

        if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
            setTutorial(false);
        }
    }

    if (topics !== null)
        return (
            <div className={"max-h-[85vh]"}>
                <ReactJoyride
                    steps={joyrideState.steps}
                    callback={handleJoyrideCallback}
                    disableScrolling={true}
                    run={tutorial}
                    scrollToFirstStep={true}
                    continuous={true}
                    showSkipButton={true}
                    styles={{
                        options: {
                            primaryColor: 'var(--wilma-green)',
                            zIndex: 99999,
                        },
                    }}
                />
                <div className="topics-wrapper mt-4">
                    <div className={"topics-main"}>
                        {
                            done ?
                                <div className="flex flex-col items-center w-full">
                                    <Image
                                        src={"/images/wilma/thumbs_up.png"}
                                        alt={"wilma thumbs"}
                                        width={250}
                                        height={250}
                                    />
                                    <a>Sie haben alle Themen erfolgreich bewertet. Sie können jetzt eigene Themen
                                        hinzufügen/löschen oder mit der Analyse fortfahren.</a>
                                    <CustomTopics topics={topics} setTopics={setTopics.bind(this)}/>


                                    <div className="flex space-x-4 mt-4">
                                        <Link href={"/"}>
                                            <button
                                                className="font-semibold py-2 px-4 rounded">
                                                <FontAwesomeIcon icon={faHouse}/> Startseite
                                            </button>
                                        </Link>
                                        <Link href={"/iros"}>
                                            <button
                                                className="font-semibold py-2 px-4 rounded">
                                                Nächster Schritt <FontAwesomeIcon icon={faForwardStep}/>
                                            </button>
                                        </Link>
                                    </div>


                                </div>
                                : (
                                    <div>
                                    <div className={"method-choice"}>
                                            <button
                                                className={list ? "active" : null}
                                                onClick={() => setList(true)}
                                                style={{width: "100px"}}
                                            >
                                                Liste
                                            </button>
                                            <button
                                                className={list ? null : "active"}
                                                onClick={() => setList(false)}
                                                style={{width: "100px"}}
                                            >
                                                Voting
                                            </button>
                                        </div>
                                        {
                                            list ?
                                                <TopicTree
                                                    topics={topics}
                                                    updateTopic={updateTopic.bind(this)}
                                                    showWilma={tutorial}
                                                />
                                                :
                                                <TopicCards
                                                    topics={topics}
                                                    updateTopic={updateTopic.bind(this)}
                                                    showWilma={tutorial}
                                                />
                                        }
                                    </div>
                                )
                        }
                    </div>
                    <div className="results-container h-full flex flex-col">
                        <div className="results grow h-full flex flex-col overflow-y-scroll">
                            <ProgressBar current={currentProgress} total={totalProgress}/>
                            <ChoiceList topics={topics} setTopics={setTopics.bind(this)}/>
                            <div className="plot-wrapper">
                                <button onClick={() => setShowStatistics(!showStatistics)} style={{marginTop: "10px"}}>
                                    Fokus {showStatistics ? "ausblenden" : "einblenden"}
                                </button>
                                {showStatistics ? <Statistics topics={topics}/> : null}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
}

export default TopicContainer;
