import React, {useEffect, useState} from "react";
import {deleteIRO, getIROs, postIRO} from "@/api/iros";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import "./IROView.css";
import Dropdown from "react-dropdown";
import IROSuggestions from "@/components/IROs/IROSuggestions/IROSuggestions";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import Link from "next/link";
import NavButtons from "@/components/NavButtons/NavButtons";

interface IROViewProps {
    topics: full_topic[],
    deleteTopic: (topic: full_topic) => void,
    currentProgress: number,
    setCurrentProgress: (value: (((prevState: number) => number) | number)) => void,
    totalProgress: number,
    setTotalProgress: (value: (((prevState: number) => number) | number)) => void
}

export const IROView = ({
                            topics,
                            deleteTopic,
                            currentProgress,
                            setCurrentProgress,
                            totalProgress,
                            setTotalProgress
                        }: IROViewProps) => {
    let [currentTopic, setCurrentTopic] = useState<full_topic | null>(null);
    let [currentIndex, setCurrentIndex] = useState<number>(0);
    let [iros, setIros] = useState<iro[]>([]);
    let [currentIros, setCurrentIros] = useState<iro[]>([]);
    let [input, setInput] = useState('');
    let [type, setType] = useState<string>("Chance");

    useEffect(() => {
        getIROs().then(r => setIros(r));
    }, []);

    useEffect(() => {
        if (iros.length > 0) {
            setCurrentIros(iros.filter((iro) => iro.fulltopic_id === currentTopic?.id));
        }
    }, [currentTopic]);

    useEffect(() => {
        setCurrentTopic(topics.length > 0 ? topics[currentIndex] : null);
    }, [topics]);


    useEffect(() => {
        getProgress("iro").then(r => {
            setCurrentProgress(r.current)
            setTotalProgress(r.total)
        })
    }, [iros])

    async function handleDelete(iro: iro) {
        await deleteIRO(iro.id!);
        setIros(iros.filter((item: iro) => item.id !== iro.id));
        setCurrentIros(currentIros.filter((item: iro) => item.id !== iro.id));
    }

    async function handleAdd() {
        if (input !== "") {
            let newIRO = await postIRO({
                id: null,
                fulltopic_id: currentTopic!.id,
                type: type,
                text: input
            });

            if (iros.length > 0) {
                setIros([...iros, newIRO]);
                setCurrentIros([...currentIros, newIRO]);
            } else {
                setIros([newIRO]);
                setCurrentIros([newIRO]);
            }
            setType("Chance");
            setInput("");
        }
    }

    async function acceptSuggestion(type: string, iro: string) {
        let newIRO = await postIRO({
            id: null,
            fulltopic_id: currentTopic!.id,
            type: type,
            text: iro
        });

        if (iros.length > 0) {
            setIros([...iros, newIRO]);
            setCurrentIros([...currentIros, newIRO]);
        } else {
            setIros([newIRO]);
            setCurrentIros([newIRO]);
        }
    }

    function handleTopicClick(topic: full_topic, index: number) {
        setCurrentTopic(topic);
        setCurrentIndex(index);
    }

    return (
            <div className={"iro-wrapper"}>
                {topics.length > 0 ? (
                        <>
                            <div className={"iro-sidebar"}>
                                <ul>
                                    {topics.map((topic, index) => {
                                        return (
                                                <li
                                                        key={topic.id}
                                                        onClick={() => handleTopicClick(topic, index)}
                                                        className={"flex flex-col items-start w-full"}
                                                        style={currentTopic === topic ? {"fontWeight": "bold"} : {"opacity": "0.6"}}
                                                >
                                                    <div>
                                                        <b>{topic.Topic.name}</b>{topic.SubTopic !== null ? ": " : ""}
                                                        {topic.SubSubTopic !== null ? (
                                                                topic.SubSubTopic.name
                                                        ) : (
                                                                topic.SubTopic !== null ? topic.SubTopic.name : ""
                                                        )}
                                                    </div>

                                                    <div className={"flex flex-row w-full justify-start"}>
                                                        <div className={"grow"}/>
                                                        <button onClick={() => deleteTopic(topic)}>
                                                            <FontAwesomeIcon icon={faTrash}/>
                                                        </button>
                                                    </div>
                                                </li>
                                        );
                                    })}
                                </ul>
                            </div>
                            <div className={"iro-content"}>
                                <div className={"iro-list"}>
                                    {currentIros.length > 0 ? (
                                            <div className={"w-[100%] pl-[55px] pr-[15px] pt-3 self-start overflow-x-scroll"}>
                                                {currentIros.map((iro) => {
                                                    return (
                                                            <div className={"flex flex-row items-center p-2"}
                                                                 key={iro.id}>
                                                                <li key={iro.id}>
                                                                    <b>{iro.type}</b>: {iro.text}
                                                                </li>
                                                                <div className={"grow"}/>
                                                                <button onClick={() => handleDelete(iro)}
                                                                        className={"ml-5"}>
                                                                    <FontAwesomeIcon icon={faTrash}/>
                                                                </button>
                                                            </div>
                                                    );
                                                })}
                                            </div>
                                    ) : (
                                            <div className={"text-center"}>Keine IROs hinzugefügt.</div>
                                    )}
                                </div>
                                <div className={"grow"}/>
                                <div className={"iro-input"}>
                                    <Dropdown
                                            options={["Chance", "Risiko", "Auswirkung"]}
                                            onChange={(e) => setType(e.value)}
                                            value={type}/>
                                    <input
                                            type={"text"}
                                            value={input}
                                            placeholder={"IRO text"}
                                            onChange={(e) => setInput(e.target.value)}
                                            className={"grow"}/>
                                    <button onClick={() => handleAdd()}>
                                        <FontAwesomeIcon icon={faPlus}/>
                                    </button>
                                </div>
                                <NavButtons currProg={currentProgress} totalProg={totalProgress} prevUrl={"/topics"} nextUrl={"/rating"}/>
                            </div>
                            <div>
                                <div className={"mb-3"}>
                                    <ProgressBar current={currentProgress} total={totalProgress}/>
                                </div>
                                <IROSuggestions topic={currentTopic} acceptSuggestion={acceptSuggestion}/>
                            </div>

                        </>
                ) : (
                        <div className={"text-center m-auto"}>
                            Keine Themen gewählt.
                        </div>
                )}
            </div>
    )
}