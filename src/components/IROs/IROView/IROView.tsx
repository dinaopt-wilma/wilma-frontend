import React, {useEffect, useState} from "react";
import {deleteIRO, getIROs, postIRO, putIRO} from "@/api/iros";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import "./IROView.css";
import Dropdown from "react-dropdown";
import IROSuggestions from "@/components/IROs/IROSuggestions/IROSuggestions";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import TextareaAutosize from "react-textarea-autosize";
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
    const [currentTopic, setCurrentTopic] = useState<full_topic | null>(null);
    const [iros, setIros] = useState<iro[]>([]);
    const [currentIros, setCurrentIros] = useState<iro[]>([]);
    const [input, setInput] = useState('');
    const [type, setType] = useState<string>("Chance");
    const [showSuggestions, setShowSuggestions] = useState(false);

    useEffect(() => {
        getIROs().then(r => setIros(r));
    }, []);

    useEffect(() => {
        if (iros.length > 0) {
            setCurrentIros(iros.filter((iro) => iro.fulltopic_id === currentTopic?.id));
        } else {
            setCurrentIros([]);
        }
    }, [currentTopic, iros]);

    useEffect(() => {
        setCurrentTopic(topics.length > 0 ? topics[0] : null);
    }, [topics]);

    useEffect(() => {
        getProgress("iro").then(r => {
            setCurrentProgress(r.current)
            setTotalProgress(r.total)
        })
    }, [iros])

    const handleDelete = async (iro: iro) => {
        await deleteIRO(iro.id!);
        setIros(iros.filter((item: iro) => item.id !== iro.id));
    }

    const handleUpdateIro = async (iro: iro, newText: string) => {
        const updated = {...iro, text: newText};
        await putIRO(updated);
        setIros(iros.map((item: iro) => item.id === updated.id ? updated : item));
    }

    const handleAdd = async () => {
        if (input.trim() === "") return;

        const newIRO = await postIRO({
            id: null,
            fulltopic_id: currentTopic!.id,
            type: type,
            text: input
        });

        setIros(prev => [...prev, newIRO]);
        setType("Chance");
        setInput("");
    }

    const acceptSuggestion = async (type: string, iro: string) => {
        const newIRO = await postIRO({
            id: null,
            fulltopic_id: currentTopic!.id,
            type: type,
            text: iro
        });

        setIros(prev => [...prev, newIRO]);
    }

    function handleTopicClick(topic: full_topic, index: number) {
        setCurrentTopic(topic);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>, iro: iro) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const target = e.target as HTMLTextAreaElement;
            target.blur();
            handleUpdateIro(iro, target.value);
        }
    }

    return (
            <div className={"iro-wrapper"}>
                {topics.length > 0 ? (
                        <>
                            <div className={"iro-sidebar"}>
                                <ul>
                                    {topics.map((topic, index) => (
                                            <li
                                                    key={topic.id}
                                                    onClick={() => handleTopicClick(topic, index)}
                                                    className={"flex flex-col items-start w-full"}
                                                    style={currentTopic === topic ? {fontWeight: "bold"} : {opacity: "0.6"}}
                                            >
                                                <div>
                                                    <b>({topic.Topic.code}) {topic.Topic.name}{topic.SubTopic && ":"}</b> <br/>
                                                    {topic.SubTopic?.name}{topic.SubSubTopic && ":"} <br/>
                                                    {topic.SubSubTopic?.name}
                                                </div>
                                                <div className={"flex flex-row w-full justify-start"}>
                                                    <div className={"grow"}/>
                                                    <button onClick={(e) => {
                                                        e.stopPropagation();
                                                        deleteTopic(topic);
                                                    }}>
                                                        <FontAwesomeIcon icon={faTrash}/>
                                                    </button>
                                                </div>
                                            </li>
                                    ))}
                                </ul>
                            </div>
                            <div className={"iro-content"}>
                                <div className={"iro-list"}>
                                    {currentIros.length > 0 ? (
                                            <div className={"w-[100%] pl-[55px] pr-[15px] pt-3 self-start overflow-x-scroll"}>
                                                {currentIros.map((iro) => (
                                                        <div className={"flex flex-row items-center p-2"}
                                                             key={iro.id}>
                                                            <li className={"w-full"} key={iro.id}>
                                                                <b>{iro.type}</b>: <br/>
                                                                <TextareaAutosize
                                                                        defaultValue={iro.text}
                                                                        onBlur={(e) => handleUpdateIro(iro, e.target.value)}
                                                                        onKeyDown={(e) => handleKeyDown(e, iro)}
                                                                        className={"w-full resize-none inline-block p-1"}
                                                                />
                                                            </li>
                                                            <div className={"grow"}/>
                                                            <button onClick={() => handleDelete(iro)}
                                                                    className={"ml-5"}>
                                                                <FontAwesomeIcon icon={faTrash}/>
                                                            </button>
                                                        </div>
                                                ))}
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
                                    <button onClick={handleAdd}>
                                        <FontAwesomeIcon icon={faPlus}/>
                                    </button>
                                </div>
                                <NavButtons currProg={currentProgress} totalProg={totalProgress} prevUrl={"/topics"} nextUrl={"/rating"}/>
                            </div>
                            <div>
                                <div className={"mb-3"}>
                                    <ProgressBar current={currentProgress} total={totalProgress}/>
                                </div>
                                {
                                    showSuggestions ? (
                                            <div className={"flex flex-col items-center"}>
                                                <button className={"m-2"} onClick={() => setShowSuggestions(false)}>
                                                    Vorschläge ausblenden
                                                </button>
                                                <IROSuggestions topic={currentTopic} acceptSuggestion={acceptSuggestion}/>
                                            </div>
                                    ) : (
                                            <div className={"w-[15vw] h-full flex items-start justify-center"}>
                                                <button onClick={() => setShowSuggestions(true)} className={"mt-[30vh]"}>
                                                    KI-Vorschläge anzeigen
                                                </button>
                                            </div>
                                    )
                                }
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