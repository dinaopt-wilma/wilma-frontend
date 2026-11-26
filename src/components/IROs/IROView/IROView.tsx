import React, {useEffect, useMemo, useState} from "react";
import {deleteIRO, getIROs, postIRO, putIRO} from "@/api/iros";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faGripLines, faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import "./IROView.css";
import IROSuggestions from "@/components/IROs/IROSuggestions/IROSuggestions";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import TextareaAutosize from "react-textarea-autosize";
import {keycloak} from "@/auth/keycloak";
import {TYPES_ORDER} from "@/constants/order";
import {useDragAndDrop} from "@/hooks/DragAndDrop";
import {full_topic, TopicType} from "@/types/topic";
import Dropdown from "@/components/Dropdown/Dropdown";
import Empty from "@/components/Empty/Empty";
import {useApiCall} from "@/hooks/useApiCall";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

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
    const [input, setInput] = useState('');
    const [type, setType] = useState<string>("Chance");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [message, setMessage] = useState("");
    const call = useApiCall();

    const {status, data: iros, setData: setIros, reload} = useAsyncData(() => getIROs(keycloak.token ?? ''));

    const currentIros = useMemo(
            () => (iros ?? []).filter(iro => iro.fulltopic_id === currentTopic?.id),
            [iros, currentTopic]
    );

    const groupedIros = useMemo(() => {
        const grouped: { [key: string]: iro[] } = {};
        TYPES_ORDER.forEach(type => {
            grouped[type] = currentIros
                    .filter(iro => iro.type === type)
                    .sort((a, b) => a.text.localeCompare(b.text));
        });
        return grouped;
    }, [currentIros]);

    const {
        draggedItem: draggedIro,
        handleDragStart,
        handleDragOver,
        handleDrop: baseDrop,
        handleDragEnd,
        isDragging,
        isDropTarget
    } = useDragAndDrop<iro>({
        onItemUpdate: async () => {
        },
        getItemType: (iro) => iro.type
    });

    useEffect(() => {
        setCurrentTopic(topics.length > 0 ? topics[0] : null);
    }, [topics]);

    useEffect(() => {
        setShowSuggestions(false);
    }, [currentTopic]);

    useEffect(() => {
        call(() => getProgress("iro", keycloak.token ?? ''), 'Fortschritt laden').then(res => {
            if (!res.ok) return;
            setCurrentProgress(res.data.current);
            setTotalProgress(res.data.total);
        });
    }, [iros, call]);

    if (topics.length === 0) {
        return (
                <div className={"iro-wrapper"}>
                    <Empty text={"Keine Themen gewählt."}/>
                </div>
        )
    }

    if (status !== 'ready' || !iros) {
        return <DataState status={status} onRetry={reload}>{null}</DataState>;
    }

    async function handleDelete(iro: iro) {
        const res = await call(() => deleteIRO(iro.id!, keycloak.token ?? ''), 'IRO löschen');
        if (!res.ok) return;
        setIros(iros!.filter((item: iro) => item.id !== iro.id));
    }

    const handleUpdateIro = async (iro: iro, newText: string) => {
        const updated = {...iro, text: newText};
        const res = await call(() => putIRO(updated, keycloak.token ?? ''), 'IRO speichern');
        if (!res.ok) return;
        setIros(iros!.map((item: iro) => item.id === updated.id ? updated : item));
    }

    async function handleAdd() {
        if (input.trim() === "") return;

        const res = await call(() => postIRO({
            id: null,
            fulltopic_id: currentTopic!.id,
            type: type,
            text: input
        }, keycloak.token ?? ''), 'IRO hinzufügen');
        if (!res.ok) return;

        setIros(prev => [...(prev ?? []), res.data]);
        setType("Chance");
        setInput("");

        if (Math.random() > 0.75) {
            const messages = [
                "Weiter so!",
                "Super gemacht!",
                "Klasse Arbeit!",
                "Gut gemacht!",
                "Starke Leistung!",
                "Hut ab!",
                "Toller Einsatz!",
                "Echt stark!"
            ];

            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            setMessage(randomMessage);

            setTimeout(() => {
                setMessage("");
            }, 2000)
        }
    }

    const acceptSuggestion = async (type: string, iro: string) => {
        const res = await call(() => postIRO({
            id: null,
            fulltopic_id: currentTopic!.id,
            type: type,
            text: iro
        }, keycloak.token ?? ''), 'IRO hinzufügen');
        if (!res.ok) return;

        setIros(prev => [...(prev ?? []), res.data]);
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
        return iros!.some((iro) => iro.fulltopic_id === topic.id);
    }

    const handleDropWithType = async (e: React.DragEvent, targetType: string) => {
        e.preventDefault();

        if (draggedIro && draggedIro.type !== targetType) {
            const updatedIro = {...draggedIro, type: targetType};
            const res = await call(() => putIRO(updatedIro, keycloak.token ?? ''), 'IRO verschieben');
            if (res.ok) setIros(iros!.map(item => item.id === updatedIro.id ? updatedIro : item));
        }

        await baseDrop(e, targetType);
    };

    const isCustomTopic = (topic: full_topic) => {
        if (!topic?.Topic?.code) {
            return false;
        }
        return /^[ESG]-ET\d+$/.test(topic.Topic.code);
    };

    return (
            <div className={"iro-wrapper"}>
                <div className={"iro-sidebar"}>
                    <ul>
                        {topics.map((topic) => (
                                <li
                                        key={topic.id}
                                        onClick={() => setCurrentTopic(topic)}
                                        title={topic.comment ?? undefined}
                                        style={{
                                            ...(hasTopicIro(topic) ? {color: "var(--wilma-green)"} : {}),
                                            ...(currentTopic === topic ? {fontWeight: "bold"} : {opacity: "85%"}),
                                        }}
                                >
                                    <div className={"w-full"}>
                                        <b>({topic.Topic.code}) {topic.Topic.name}{topic.SubTopic && ":"}</b>
                                        <br/>
                                        {topic.SubTopic?.name}{topic.SubSubTopic && ":"} <br/>
                                        {topic.SubSubTopic?.name}
                                        <div className={"flex justify-end"}>
                                            {hasTopicIro(topic) &&
                                                    <FontAwesomeIcon className={"m-5"} icon={faCheck}/>}
                                        </div>
                                    </div>

                                    {!hasTopicIro(topic) && topic.type !== TopicType.VSME_BASE
                                            && topic.type !== TopicType.VSME_CUSTOM && !isCustomTopic(topic) && (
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
                                            )}
                                </li>
                        ))}
                    </ul>
                </div>
                <div className={"iro-content"}>
                    <div className={"iro-list"}>
                        {currentIros.length > 0 ? (
                                <div className={"w-full pl-[55px] pr-[15px] pt-3 self-start overflow-auto"}>
                                    {TYPES_ORDER.map(type => (
                                                    <div
                                                            key={type}
                                                            className={`dropzone ${isDropTarget(type) ? 'dropzone--active' : ''}`}
                                                            onDragOver={handleDragOver}
                                                            onDrop={(e) => handleDropWithType(e, type)}
                                                    >
                                                        <b>{type}</b>: <br/>
                                                        {groupedIros[type].length > 0 ? groupedIros[type].map((iro) => (
                                                                        <div
                                                                                className={`flex flex-row items-center p-2 cursor-move transition-opacity ${
                                                                                        isDragging(iro) ? 'opacity-50' : ''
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
                                                                                        className={"w-full inline-block p-2"}
                                                                                        onDragStart={(e) => e.preventDefault()}
                                                                                />
                                                                            </li>
                                                                            <div className={"grow"}/>
                                                                            <button onClick={() => handleDelete(iro)}>
                                                                                <FontAwesomeIcon icon={faTrash}/>
                                                                            </button>
                                                                        </div>
                                                                )
                                                        ) : (
                                                                <div className={"empty-state"}>
                                                                    Keine IROs.
                                                                </div>
                                                        )}
                                                    </div>
                                            )
                                    )}
                                </div>
                        ) : (
                                <div className={"empty-state"}>Keine IROs hinzugefügt.</div>
                        )}
                    </div>
                    <div className={"iro-input"}>
                        <Dropdown
                                options={[
                                    {label: "Chance", value: "Chance"},
                                    {label: "Risiko", value: "Risiko"},
                                    {label: "Auswirkung", value: "Auswirkung"},
                                ]}
                                onChange={(e) => setType(e.value as string)}
                                value={type}/>
                        {message !== "" &&
                                <div className={"motivation-message"}>
                                    {message}
                                </div>
                        }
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
                        Vorschläge {showSuggestions ? "ausblenden" : "einblenden"}
                    </button>
                    <div className={"ai-suggestions-wrapper"}>
                        <IROSuggestions
                                topic={currentTopic}
                                existingIros={currentIros}
                                acceptSuggestion={acceptSuggestion}
                                visible={showSuggestions}
                        />
                    </div>
                    <div className={"flex-spacer"}/>
                    <div className={"info-area"}>
                        <b>HINWEIS: </b> <br/>
                        Bitte denken Sie daran, dass die KI-Vorschläge lediglich Hilfestellungen bieten.
                        Sie sollten stets vor dem Hintergrund Ihres Unternehmens kritisch hinterfragt
                        werden.
                    </div>
                </div>
            </div>
    )
}
