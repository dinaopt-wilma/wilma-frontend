'use-client'
import React, {useEffect, useState} from "react";
import './TopicContainer.css';
import {TopicTree} from "./Tree/TopicTree";
import {ChoiceList} from "./Sidebar/ChoiceList";
import {joyrideState} from "./JoyrideSteps";
import ReactJoyride, {STATUS} from "react-joyride";
import {Statistics} from "./Sidebar/Statistics";
import {TopicCards} from "./Cards/TopicCards";
import {getTopics} from "@/utils/backend_connections";
import Image from "next/image";

function TopicContainer() {
    let [topics, setTopics] = useState(null);
    let [tutorial, setTutorial] = useState(true);
    let [showStatistics, setShowStatistics] = useState(false);
    let [list, setList] = useState(true);
    let [done, setDone] = useState(false);
    let [message, setMessage] = useState("");

    useEffect(() => {
        getTopics().then(r => setTopics(r.topics));
    }, []);

    async function exportTopics() {
        // TODO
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
                <div className={"analysis-header"}>
                    <Image
                        src="/images/wilma/multitask.png"
                        alt="image"
                        height={100}
                        width={100}
                    />
                    <a>Nachhaltigkeitsthemen &gt;&gt; Wesentlichkeitsanalyse mit Wilma</a>
                </div>
                <div className="topics-wrapper">
                    <div className={"topics-main"}>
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
                                <TopicTree topics={topics} setTopics={setTopics.bind(this)} showWilma={tutorial}
                                           setDone={setDone.bind(this)} done={done}/>
                                :
                                <TopicCards topics={topics} setTopics={setTopics.bind(this)} showWilma={tutorial}
                                            setDone={setDone.bind(this)} done={done}/>
                        }

                        {
                            done ? message :
                                <button className={"export-topics"} onClick={() => {
                                    exportTopics().then(() => setDone(true))
                                }}>
                                    Themen übernehmen
                                </button>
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
