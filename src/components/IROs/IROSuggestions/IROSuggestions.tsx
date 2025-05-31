import {useEffect, useRef, useState} from "react";
import "./IROSuggestions.css";
import {fetchIROSuggestions} from "@/api/openai";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faRotate, faTrash} from "@fortawesome/free-solid-svg-icons";
import TextareaAutosize from 'react-textarea-autosize';

interface IROSuggestionProps {
    topic: full_topic | null;
    acceptSuggestion: (type: string, iro: string) => void;
    visible: boolean;
}

export default function IROSuggestions({topic, acceptSuggestion, visible}: IROSuggestionProps) {
    let [currentSuggestions, setCurrentSuggestions] = useState<{ type: string, iro: string }[] | null>([]);
    let [currentTopic, setCurrentTopic] = useState<full_topic | null>(topic);
    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
        setCurrentSuggestions([]);
        if (topic !== null && topic !== currentTopic && visible) {
            setCurrentTopic(topic);
            updateSuggestions();
        }
    }, [topic]);

    useEffect(() => {
        if (!visible) {
            setCurrentSuggestions([]);
        }

        if (topic !== null && visible) {
            updateSuggestions();
        }
    }, [visible]);

    async function updateSuggestions() {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        const controller = new AbortController();
        abortControllerRef.current = controller;

        setCurrentSuggestions([]);

        try {
            let suggestions = await fetchIROSuggestions(topic!);
            if (!controller.signal.aborted) {
                setCurrentSuggestions(suggestions?.suggestions!);
            }
        } catch (error) {
            setCurrentSuggestions(null);
        }
    }

    function deleteSuggestion(i: number) {
        if (currentSuggestions !== null) {
            let newSuggestions = currentSuggestions.filter((_item, index) => index !== i);

            if (newSuggestions.length > 0) {
                setCurrentSuggestions(newSuggestions);
            } else {
                setCurrentSuggestions(newSuggestions);
                updateSuggestions();
            }
        }
    }

    if (!visible) {
        return null;
    }

    return (
            <div className={"w-full"}>
                <div className={"w-full text-center mb-4 mt-2"}>
                    <b>KI-Vorschläge</b>
                    <button onClick={updateSuggestions} className={"rounded-full px-2 py-1 ml-2"}>
                        <FontAwesomeIcon icon={faRotate}/>
                    </button>
                </div>
                {
                    currentSuggestions !== null ? (
                            <ul className={"p-2 overflow-y-scroll"}>
                                {
                                        currentSuggestions.length === 0 && (
                                                <div className={"h-full flex flex-col"}>
                                                    <div className={"grow"}/>
                                                    <div className={"text-center self-center"}>
                                                        Lade Vorschläge...
                                                    </div>
                                                    <div className={"grow"}/>
                                                </div>
                                        )
                                }
                                {currentSuggestions.map((item, i) => (
                                        <li key={i}>
                                            <div className={"flex flex-col"}>
                                                <div>
                                                    <b>{item.type}</b>:
                                                </div>
                                                <TextareaAutosize
                                                        value={item.iro}
                                                        // @ts-ignore
                                                        onChange={e => {
                                                            let newSuggestions = [...currentSuggestions]
                                                            newSuggestions[i].iro = e.target.value;
                                                            setCurrentSuggestions(newSuggestions);
                                                        }}
                                                />
                                                <div className={"flex flex-row"}>
                                                    <div className={"grow"}/>
                                                    <button onClick={() => {
                                                        acceptSuggestion(item.type, item.iro);
                                                        deleteSuggestion(i);
                                                    }}>
                                                        <FontAwesomeIcon icon={faPlus}/>
                                                    </button>
                                                    <button onClick={() => deleteSuggestion(i)}>
                                                        <FontAwesomeIcon icon={faTrash}/>
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                ))}
                            </ul>
                    ) : (
                            <div>
                                Keine Vorschläge. Möglicherweise wurde kein API-Key angegeben, weshalb keine
                                Vorschläge geladen werden konnten.
                            </div>
                    )
                }
                <div className={'text-lg text-center mt-2'}>
                    <b>HINWEIS: </b> <br/>
                    Bitte denken Sie daran, dass die KI-Vorschläge lediglich Hilfestellungen bieten.
                    Sie sollten stets vor dem Hintergrund Ihres Unternehmens kritisch hinterfragt werden.
                </div>
            </div>
    )
}