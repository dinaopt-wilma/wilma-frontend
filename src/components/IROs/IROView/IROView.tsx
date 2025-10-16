import React, {useEffect, useState} from "react";
import {deleteIRO, getIROs, postIRO, putIRO} from "@/api/iros";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faGripLines, faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import "./IROView.css";
import Dropdown from "react-dropdown";
import IROSuggestions from "@/components/IROs/IROSuggestions/IROSuggestions";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import TextareaAutosize from "react-textarea-autosize";
import {keycloak} from "@/auth/keycloak";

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
    const [draggedIro, setDraggedIro] = useState<iro | null>(null);

    useEffect(() => {
        getIROs(keycloak.token ?? '').then(setIros);
    }, []);

    useEffect(() => {
        setShowSuggestions(false);
    }, [currentTopic]);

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
        getProgress("iro", keycloak.token ?? '').then(r => {
            setCurrentProgress(r.current)
            setTotalProgress(r.total)
        })
    }, [iros])

    async function handleDelete(iro: iro) {
        await deleteIRO(iro.id!, keycloak.token ?? '');
        setIros(iros.filter((item: iro) => item.id !== iro.id));
    }

    const handleUpdateIro = async (iro: iro, newText: string) => {
        const updated = {...iro, text: newText};
        await putIRO(updated, keycloak.token ?? '');
        setIros(iros.map((item: iro) => item.id === updated.id ? updated : item));
    }

    async function handleAdd() {
        if (input.trim() === "") return;

        if (input !== "") {
            let newIRO = await postIRO({
                id: null,
                fulltopic_id: currentTopic!.id,
                type: type,
                text: input
            }, keycloak.token ?? '');

            setIros(prev => [...prev, newIRO]);
            setType("Chance");
            setInput("");
        }
    }

    const acceptSuggestion = async (type: string, iro: string) => {
        const newIRO = await postIRO({
            id: null,
            fulltopic_id: currentTopic!.id,
            type: type,
            text: iro
        }, keycloak.token ?? '');

        setIros(prev => [...prev, newIRO]);
    }

    function handleTopicClick(topic: full_topic) {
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

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAdd();
        }
    }

    function hasTopicIro(topic: full_topic) {
        return iros.find((iro) => iro.fulltopic_id === topic.id);
    }

    const handleDragStart = (e: React.DragEvent, iro: iro) => {
        setDraggedIro(iro);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = async (e: React.DragEvent, targetType: string) => {
        e.preventDefault();

        if (draggedIro && draggedIro.type !== targetType) {
            const updatedIro = {...draggedIro, type: targetType};
            await putIRO(updatedIro, keycloak.token ?? '');
            setIros(iros.map(item => item.id === updatedIro.id ? updatedIro : item));
        }

        setDraggedIro(null);
    };

    const handleDragEnd = () => {
        setDraggedIro(null);
    };

    const iroTypesOrder = ["Chance", "Risiko", "Auswirkung"];
    const groupedIros: { [key: string]: iro[] } = {};
    iroTypesOrder.forEach(type => {
        groupedIros[type] = currentIros
                .filter(iro => iro.type === type)
                .sort((a, b) => a.text.localeCompare(b.text));
    });

    return (
            <div className={"iro-wrapper"}>
                {topics.length > 0 ? (
                        <>
                            <div className={"iro-sidebar"}>
                                <ul>
                                    {
                                        topics.map((topic) => (
                                                <li
                                                        key={topic.id}
                                                        onClick={() => handleTopicClick(topic)}
                                                        title={topic.comment ?? undefined}
                                                        className={"flex flex-col items-start w-full"}
                                                        style={{
                                                            ...(hasTopicIro(topic) ? {color: "var(--wilma-green)"} : {}),
                                                            ...(currentTopic === topic ? {fontWeight: "bold"} : {opacity: "85%"}),
                                                            padding: "5px",
                                                            borderRadius: "5px",
                                                        }}
                                                >
                                                    <div>
                                                        <b>({topic.Topic.code}) {topic.Topic.name}{topic.SubTopic && ":"}</b>
                                                        {
                                                                hasTopicIro(topic) &&
                                                                <FontAwesomeIcon className={"ml-5"} icon={faCheck}/>
                                                        }
                                                        <br/>
                                                        {topic.SubTopic?.name}{topic.SubSubTopic && ":"} <br/>
                                                        {topic.SubSubTopic?.name}
                                                    </div>

                                                    {
                                                            !hasTopicIro(topic) && (
                                                                    <div className={"flex flex-row w-full justify-start"}>
                                                                        <div className={"grow"}/>
                                                                        <button
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    deleteTopic(topic);
                                                                                }}
                                                                        >
                                                                            <FontAwesomeIcon icon={faTrash}/>
                                                                        </button>
                                                                    </div>
                                                            )
                                                    }
                                                </li>
                                        ))
                                    }
                                </ul>
                            </div>
                            <div className={"iro-content"}>
                                <div className={"iro-list"}>
                                    {currentIros.length > 0 ? (
                                            <div className={"w-[100%] pl-[55px] pr-[15px] pt-3 self-start overflow-auto"}>
                                                {iroTypesOrder.map(type => (
                                                                <div
                                                                        key={type}
                                                                        className={`mb-6 p-2 rounded transition-colors ${
                                                                                draggedIro && draggedIro.type !== type
                                                                                        ? 'bg-blue-50 border-2 border-dashed border-blue-300'
                                                                                        : ''
                                                                        }`}
                                                                        onDragOver={handleDragOver}
                                                                        onDrop={(e) => handleDrop(e, type)}
                                                                >
                                                                    <b>{type}</b>: <br/>
                                                                    {groupedIros[type].length > 0 ? groupedIros[type].map((iro) => (
                                                                                    <div
                                                                                            className={`flex flex-row items-center p-2 cursor-move transition-opacity ${
                                                                                                    draggedIro?.id === iro.id ? 'opacity-50' : ''
                                                                                            }`}
                                                                                            key={iro.id}
                                                                                            draggable
                                                                                            onDragStart={(e) => handleDragStart(e, iro)}
                                                                                            onDragEnd={handleDragEnd}
                                                                                    >
                                                                                        <li className={"w-full"} key={iro.id}>
                                                                                            <FontAwesomeIcon icon={faGripLines}
                                                                                                             className="text-gray-400 mr-3 cursor-move"/>
                                                                                            <TextareaAutosize
                                                                                                    defaultValue={iro.text}
                                                                                                    onBlur={(e) => handleUpdateIro(iro, e.target.value)}
                                                                                                    onKeyDown={(e) => handleKeyDown(e, iro)}
                                                                                                    className={"w-full inline-block p-1"}
                                                                                                    onDragStart={(e) => e.preventDefault()}
                                                                                            />
                                                                                        </li>
                                                                                        <div className={"grow"}/>
                                                                                        <button onClick={() => handleDelete(iro)}
                                                                                                className={"iro-add-button"}>
                                                                                            <FontAwesomeIcon icon={faTrash}/>
                                                                                        </button>
                                                                                    </div>
                                                                            )
                                                                    ) : (
                                                                            <div className={"w-full text-center text-2xl"}>
                                                                                <i>Keine IROs.</i>
                                                                            </div>
                                                                    )}
                                                                </div>
                                                        )
                                                )}
                                            </div>
                                    ) : (
                                            <div className={"text-center"}>Keine IROs hinzugefügt.</div>
                                    )}
                                </div>
                                <div className={"iro-input"}>
                                    <Dropdown
                                            options={["Chance", "Risiko", "Auswirkung"]}
                                            onChange={(e) => setType(e.value)}
                                            value={type}/>
                                    <TextareaAutosize
                                            value={input}
                                            placeholder={"IRO Text"}
                                            onChange={(e) => setInput(e.target.value)}
                                            onKeyDown={handleInputKeyDown}
                                            className={"grow"}
                                            minRows={1}
                                    />
                                    <button onClick={handleAdd}>
                                        <FontAwesomeIcon icon={faPlus}/>
                                    </button>
                                </div>
                            </div>
                            <div className={"ai-suggestions"}>
                                <div className={"mb-3"}>
                                    <ProgressBar current={currentProgress} total={totalProgress}/>
                                </div>
                                <button className={"m-2"} onClick={() => setShowSuggestions(!showSuggestions)}>
                                    KI-Vorschläge {showSuggestions ? "ausblenden" : "einblenden"}
                                </button>
                                <div className={"flex flex-col items-center overflow-y-scroll"}>
                                    <IROSuggestions
                                            topic={currentTopic}
                                            acceptSuggestion={acceptSuggestion}
                                            visible={showSuggestions}
                                    />
                                </div>
                                <div className={"flex-spacer"}/>
                                <div className="info-area">
                                    <b>HINWEIS: </b> <br/>
                                    Bitte denken Sie daran, dass die KI-Vorschläge lediglich Hilfestellungen bieten.
                                    Sie sollten stets vor dem Hintergrund Ihres Unternehmens kritisch hinterfragt
                                    werden.
                                </div>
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