import React, {useEffect, useState} from "react";
import ReactJoyride, {STATUS} from "react-joyride";
import {TopicTree} from "./Tree/TopicTree";
import {ChoiceList} from "./Sidebar/ChoiceList";
import {joyrideState} from "./JoyrideSteps";
import {Statistics} from "./Sidebar/Statistics";
import {TopicCards} from "./Cards/TopicCards";
import {getTopics, putSubSubTopic, putSubTopic} from "@/utils/backend_connections/topics";
import {NO, YES} from "@/constants/topic_status";
import Image from "next/image";
import Link from "next/link";
import './TopicContainer.css';

'use-client'

function TopicContainer() {
    let [topics, setTopics] = useState(null);
    let [tutorial, setTutorial] = useState(true);
    let [showStatistics, setShowStatistics] = useState(false);
    let [list, setList] = useState(true);
    let [done, setDone] = useState(false);

    useEffect(() => {
        getTopics().then(r => {
            let idx = 0;
            let items = []

            for (let item of r) {
                item = {
                    ...item,
                    "id": idx
                };
                idx += 1;
                items = [...items, item]
            }

            setTopics(items)
            const unrankedTopics = r.filter((item) => {
                let topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic
                if (topic.status !== YES && topic.status !== NO)
                    return item;
            });

            if (unrankedTopics.length === 0)
                setTutorial(false);
        });
    }, []);

    useEffect(() => {
        if (topics === null)
            return;
        const unrankedTopics = topics.filter((item) => {
            let topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic
            if (topic.status !== YES && topic.status !== NO)
                return item;
        });

        if (unrankedTopics.length === 0)
            setDone(true);
        else if (done)
            setDone(false)
    }, [topics]);

    async function updateTopic(topic, status) {
        let updated = topic;
        if (updated.SubSubTopic !== null) {
            updated.SubSubTopic.status = status;
            await putSubSubTopic(updated.SubSubTopic);
        } else {
            updated.SubTopic.status = status;
            await putSubTopic(updated.SubTopic);
        }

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
            <div>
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
                <div className="topics-wrapper">
                    <div className={"topics-main"}>
                        {
                            done ?
                                <div className="flex flex-col items-center">
                                    <Image
                                        src={"/images/wilma/thumbs_up.png"}
                                        alt={"wilma thumbs"}
                                        width={250}
                                        height={250}
                                    />
                                    <a>Sie haben alle Themen erfolgreich bewertet</a>
                                    <Link href={"/rating"}>
                                        <button>
                                            Weiter
                                        </button>
                                    </Link>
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
                    <div className={"results"}>
                        <ChoiceList topics={topics} setTopics={setTopics.bind(this)}/>
                        <div className={"plot-wrapper"}>
                            <button onClick={() => setShowStatistics(!showStatistics)} style={{marginTop: "10px"}}>
                                Fokus einblenden
                            </button>
                            {
                                showStatistics ?
                                    <Statistics topics={topics}/>
                                    : null
                            }
                        </div>
                    </div>
                </div>
            </div>
        );
}

export default TopicContainer;
