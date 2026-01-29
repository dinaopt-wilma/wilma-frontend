import {useEffect, useRef, useState} from "react";
import "./IROSuggestions.css";
import {fetchIROSuggestions} from "@/api/aiService";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faRotate, faTrash} from "@fortawesome/free-solid-svg-icons";
import TextareaAutosize from 'react-textarea-autosize';
import InfoInput from "@/components/IROs/IROSuggestions/InfoInput/InfoInput";
import {full_topic} from "@/types/topic";

interface IROSuggestionProps {
    topic: full_topic | null;
    acceptSuggestion: (type: string, iro: string) => void;
    visible: boolean;
}

export type PromptOptions = {
    employees?: number;
    size?: string;
    industry?: string;
    products?: string;
    locations?: string;
    supplyChain?: string;
    additional?: string;
}

export default function IROSuggestions({topic, acceptSuggestion, visible}: IROSuggestionProps) {
    let [currentSuggestions, setCurrentSuggestions] = useState<{ type: string, iro: string }[] | null>([]);
    let [currentTopic, setCurrentTopic] = useState<full_topic | null>(topic);
    let [additionalInformation, setAdditionalInformation] = useState<PromptOptions>({});
    let [promptOptionsOpen, setPromptOptionsOpen] = useState(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => {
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

    useEffect(() => {
        if (!promptOptionsOpen) {
            updateSuggestions();
        }
    }, [promptOptionsOpen]);

    async function updateSuggestions() {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        const controller = new AbortController();
        abortControllerRef.current = controller;

        setCurrentSuggestions([]);

        try {
            let suggestions = await fetchIROSuggestions(topic!, additionalInformation);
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
            <div className="suggestion-container">
                <div className="suggestion-header">
                    <b>KI-Vorschläge</b>
                    <button onClick={updateSuggestions} className="refresh-button">
                        <FontAwesomeIcon icon={faRotate}/>
                    </button>
                    <button className={"m-2"} onClick={() => setPromptOptionsOpen(true)}>
                        Vorschläge verfeinern
                    </button>
                </div>
                {
                        promptOptionsOpen && (
                                <InfoInput
                                        onClose={() => setPromptOptionsOpen(false)}
                                        additionalInformation={additionalInformation}
                                        setAdditionalInformation={setAdditionalInformation}
                                />
                        )
                }
                {
                    currentSuggestions !== null ? (
                            <ul className="suggestion-list">
                                {
                                        currentSuggestions.length === 0 && (
                                                <div className="loading-container">
                                                    <div className="flex-spacer"/>
                                                    <div className="loading-text">
                                                        Lade Vorschläge...
                                                    </div>
                                                    <div className="flex-spacer"/>
                                                </div>
                                        )
                                }
                                {currentSuggestions.map((item, i) => (
                                        <li key={i}>
                                            <div className="suggestion-item">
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
                                                <div className="button-row">
                                                    <div className="flex-spacer"/>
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
            </div>
    )
}