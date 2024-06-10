import React, {useEffect, useRef, useState} from "react";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";
import {faAngleUp} from "@fortawesome/free-solid-svg-icons/faAngleUp";
import Dropdown from 'react-dropdown';
import "./Dropdown.css";
import "./RatingField.css";
import {deleteRating, postRating, putRating} from "@/utils/backend_connections/ratings";


export const RatingField = (props: {
    topic: full_topic
    answer: rating | null
}) => {
    let [topic] = useState(props.topic);
    let [answer, setAnswer] = useState(props.answer);
    let [impact, setImpact] = useState("Positiv");
    let [fact, setFact] = useState(false);
    let [scale, setScale] = useState<number | null>(null);
    let [scope, setScope] = useState<number | null>(null);
    let [changeability, setChangeability] = useState<number | null>(null);
    let [probability, setProbability] = useState<number | null>(null);

    let [message, setMessage] = useState("");
    let [collapsed, setCollapsed] = useState(false);
    let [init, setInit] = useState(true);
    const shouldSkipEffect = useRef(false);

    function initInput() {
        if (answer !== null) {
            if (answer.impact !== null)
                setImpact(answer.impact === "POSITIVE" ? "Positiv" : "Negativ")
            if (answer.fact !== null)
                setFact(answer.fact);
            if (answer.scale !== null)
                setScale(answer.scale);
            if (answer.scope !== null)
                setScope(answer.scope);
            if (answer.changeability !== null)
                setChangeability(answer.changeability);
            if (answer.probability !== null)
                setProbability(answer.probability);

            let answered = true;

            if (answer.scope !== null && answer.scale !== null) {
                if (answer.impact === "Negativ") {
                    if (answer.changeability === null) {
                        answered = false;
                    }
                }
                if (!answer.fact) {
                    if (answer.probability === null) {
                        answered =  false;
                    }
                }
                setCollapsed(answered);
            }
        }
        setInit(false);
    }

    useEffect(() => {
        initInput();
    }, []);

    useEffect(() => {
        if (!init) {
            if (shouldSkipEffect.current)
                shouldSkipEffect.current = false;
            else
                submitAnswer();
        }
    }, [impact, fact, scope, scale, changeability, probability]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setMessage("");
        }, 3000);
        return () => clearTimeout(timer);
    }, [message]);

    async function submitAnswer() {
        let result;
        if (answer !== null) {
            result = await putRating({
                id: answer.id,
                sub_topic_id: answer.sub_topic_id,
                sub_sub_topic_id: answer.sub_sub_topic_id,
                impact: impact === "Positiv" ? "POSITIVE" : "NEGATIVE",
                fact: fact,
                scale: scale,
                scope: scope,
                changeability: changeability,
                probability: probability,
            });
            setAnswer(result);
        } else {
            result = await postRating({
                id: null,
                sub_topic_id: topic.SubTopic.id,
                sub_sub_topic_id: topic.SubSubTopic !== null ? topic.SubSubTopic.id : null,
                impact: impact === "Positiv" ? "POSITIVE" : "NEGATIVE",
                fact: fact,
                scale: scale !== null ? scale : null,
                scope: scope !== null ? scale : null,
                changeability: changeability !== null ? scale : null,
                probability: probability !== null ? scale : null,
            });
            setAnswer(result);
        }

        if (Object.keys(result).length !== 0) {
            setMessage("Gespeichert");
            setAnswer(result);
        } else {
            setMessage("Fehler beim Speichern der Antwort");
        }
    }

    async function delAnswer() {
        shouldSkipEffect.current = true;

        let result = null;
        if (answer !== null && answer.id !== null)
            result = await deleteRating(answer.id);

        if (result !== null && result === 200) {
            setMessage("Gelöscht");
        } else if (result !== null) {
            setMessage("Fehler beim Löschen der Antwort");
        }

        setAnswer(null);
        setImpact("Positiv");
        setFact(false);
        setScale(null);
        setScope(null);
        setChangeability(null);
        setProbability(null);
    }

    function checkAnswered(): boolean {
        if (scope !== null && scale !== null) {
            if (impact === "Negativ") {
                if (changeability === null) {
                    return false;
                }
            }
            if (!fact) {
                if (probability === null) {
                    return false;
                }
            }
            return true;
        }
        return false;
    }

    return (
        <div className={checkAnswered() ? "question-field-answered" : "question-field"}>
            <div className={"collapsed"}>
                <div style={{display: "flex", flexDirection: "row"}}>
                    <button onClick={() => setCollapsed(!collapsed)}>
                        {collapsed ?
                            <FontAwesomeIcon icon={faAngleDown}/> :
                            <FontAwesomeIcon icon={faAngleUp}/>}
                    </button>
                    <a>
                        <b>{topic.Topic.name}:</b> <br/>
                        {topic.SubSubTopic !== null ? topic.SubSubTopic.name : topic.SubTopic.name}
                    </a>
                </div>
            </div>
            {collapsed ?
                null :
                <div className={"answer-field"}>
                    <div className={"flex flex-col text-center"}>
                        Auswirkung:
                        <Dropdown
                            options={["Positiv", "Negativ"]}
                            onChange={(e) => setImpact(e.value)}
                            value={impact}
                        />
                    </div>

                    <div className={"flex flex-col text-center"}>
                        Tatsächlich oder Potenziell
                        <Dropdown
                            options={["Tatsächlich", "Potenziell"]}
                            onChange={(e) => {
                                if (e.value === "Tatsächlich")
                                    setFact(true);
                                else
                                    setFact(false);
                            }}
                            value={fact ? "Tatsächlich" : "Potenziell"}
                        />
                    </div>

                    <div className={"flex flex-col text-center"}>
                        Ausmaß (1-5)
                        <input
                            value={scale || ''}
                            placeholder={"Bitte angeben"}
                            type={"number"}
                            min={1}
                            max={5}
                            onChange={(e) => setScale(e.target.valueAsNumber)}
                            onBlur={() => {
                                if (scale !== null) {
                                    submitAnswer();
                                }
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    if (scale !== null) {
                                        submitAnswer();
                                    }
                                }
                            }}
                        />
                    </div>

                    <div className={"flex flex-col text-center"}>
                        Umfang (1-5)
                        <input
                            value={scope || ''}
                            placeholder={"Bitte angeben"}
                            type={"number"}
                            min={1}
                            max={5}
                            onChange={(e) => setScope(e.target.valueAsNumber)}
                            onBlur={() => {
                                if (scope !== null) {
                                    submitAnswer();
                                }
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    if (scope !== null) {
                                        submitAnswer();
                                    }
                                }
                            }}
                        />
                    </div>
                    {
                        impact === "Negativ" && (
                            <div className={"flex flex-col text-center"}>
                                Unabänderlichkeit (1-5)
                                <input
                                    value={changeability || ''}
                                    placeholder={"Bitte angeben"}
                                    type={"number"}
                                    min={1}
                                    max={5}
                                    onChange={(e) => setChangeability(e.target.valueAsNumber)}
                                    onBlur={() => {
                                        if (changeability !== null) {
                                            submitAnswer();
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            if (changeability !== null) {
                                                submitAnswer();
                                            }
                                        }
                                    }}
                                />
                            </div>
                        )
                    }
                    {
                        !fact && (
                            <div className={"flex flex-col text-center"}>
                                Wahrscheinlichkeit (in %)
                                <input
                                    value={probability || ''}
                                    placeholder={"Bitte angeben"}
                                    type={"number"}
                                    min={0}
                                    max={1}
                                    step={0.01}
                                    onChange={(e) => setProbability(e.target.valueAsNumber)}
                                    onBlur={() => {
                                        if (probability !== null) {
                                            submitAnswer();
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            if (probability !== null) {
                                                submitAnswer();
                                            }
                                        }
                                    }}
                                />
                            </div>
                        )
                    }
                    <div className={"w-1/12"}>
                        <button onClick={delAnswer}>
                            <FontAwesomeIcon icon={faTrash} title={"Antwort löschen"}/>
                        </button>
                        <span>
                        {message}
                        </span>
                    </div>
                </div>
            }
        </div>
    )
}