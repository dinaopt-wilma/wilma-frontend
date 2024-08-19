'use client'
import {KPIFooter} from "@/components/KPIs/KPI-Footer/KPIFooter";
import React, {useEffect, useState} from "react";
import {getChosenTopics} from "@/api/topics";
import {getBaseKPIs, getChosenKPIs} from "@/api/kpis";
import "@/components/TopicChoice/TopicContainer.css";
import {MainView} from "@/components/KPIs/MainView/MainView";
import {KPIView} from "@/components/KPIs/KPIView/KPIView";

type Area = 'E' | 'S' | 'G';

export default function KPI_Home(this: any) {
    const [topics, setTopics] = useState<full_topic[]>([]);
    let [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);
    let [base, setBase] = useState<baseKPI[]>([]);
    let [chosen, setChosen] = useState<chosenKPI[]>([]);
    let [area, setArea] = useState<Area>('E');
    let [currentBase, setCurrentBase] = useState<baseKPI[]>([]);
    let [currentChosen, setCurrentChosen] = useState<chosenKPI[]>([]);
    let [selected, setSelected] = useState<number | null>(null);

    function getBaseTopic(area: Area): full_topic {
        return {
            id: -1,
            Topic: {
                id: -1,
                code: area.toUpperCase(),
                name: "Base"
            },
            SubTopic: {
                id: -1,
                topic_id: -1,
                name: "Mindestanforderung"
            },
            SubSubTopic: null,
            status: null,
            comment: null
        }
    }

    useEffect(() => {
        getChosenTopics().then(r => {
            let temp_topics = [getBaseTopic('E'), getBaseTopic('S'), getBaseTopic('G'), ...r];
            setTopics(temp_topics);
            setCurrentTopics(temp_topics.filter((topic) => topic.Topic.code.startsWith(area)));
        });
        getBaseKPIs().then(r => {
            setBase(r);
            setCurrentBase(r.filter((kpi) => kpi.KPI.category_code.startsWith(area)));
        });
        getChosenKPIs().then(r => {
            setChosen(r);
            setCurrentChosen(r.filter((kpi) => kpi.KPI.category_code.startsWith(area)));
        });
    }, []);

    useEffect(() => {
        setCurrentBase(base.filter((kpi) => kpi.KPI.category_code.startsWith(area)));
        setCurrentChosen(chosen.filter((kpi) => kpi.KPI.category_code.startsWith(area)));
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [area]);


    return (
        <div className="flex flex-col items-center mt-[2vh] h-[100%]">
            <div className={"method-choice"}>
                <button
                    className={area === 'E' ? "active" : undefined}
                    onClick={() => setArea('E')}
                    style={{width: "200px"}}
                >
                    <b>E</b>nvironment (<b>E</b>)
                </button>
                <button
                    className={area === 'S' ? "active" : undefined}
                    onClick={() => setArea('S')}
                    style={{width: "200px"}}
                >
                    <b>S</b>ocial (<b>S</b>)
                </button>
                <button
                    className={area === 'G' ? "active" : undefined}
                    onClick={() => setArea('G')}
                    style={{width: "200px"}}
                >
                    <b>G</b>overnance (<b>G</b>)
                </button>
            </div>

            {
                selected === null ? (
                    <MainView currentChosen={currentChosen} currentBase={currentBase}/>
                ) : (
                    <KPIView
                        topic={currentTopics[selected]}
                        kpis={selected < 1 ? currentBase : null}
                    />
                )
            }

            <KPIFooter topics={currentTopics} selected={selected} setSelected={setSelected.bind(this)}/>
        </div>
    );
}
