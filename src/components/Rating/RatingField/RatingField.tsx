import React, {useEffect, useRef, useState} from "react";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";
import {faAngleUp} from "@fortawesome/free-solid-svg-icons/faAngleUp";
import Dropdown from 'react-dropdown';
import "./Dropdown.css";
import "./RatingField.css";
import {deleteRating, postRating, putRating} from "@/api/ratings";


export const RatingField = (props: {
    topic: full_topic
    answer: rating | null
}) => {
    let [topic] = useState(props.topic);
    let [answer, setAnswer] = useState(props.answer);

    let [type, setType] = useState<string>("Finanzielle Wesentlichkeit");
    let [impact, setImpact] = useState("Positiv");
    let [fact, setFact] = useState(false);
    let [scale, setScale] = useState<number | null>(null);
    let [scope, setScope] = useState<number | null>(null);
    let [changeability, setChangeability] = useState<number | null>(null);
    let [probability, setProbability] = useState<number | null>(null);
    let [strategies, setStrategies] = useState(false);
    let [place, setPlace] = useState<string | null>(null);
    let [comment, setComment] = useState<string | null>(null)

    let [message, setMessage] = useState("");
    let [collapsed, setCollapsed] = useState(false);
    let [init, setInit] = useState(true);
    const shouldSkipEffect = useRef(false);

    function initInput() {
        if (answer !== null) {
            if (answer.type !== null)
                setType(answer.type);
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
            if (answer.strategies !== null)
                setStrategies(answer.strategies);
            if (answer.place !== null)
                setPlace(answer.place);
            if (answer.comment !== null)
                setComment(answer.comment);

            let answered = true;

            if (answer.scope !== null && answer.scale !== null && answer.strategies !== null) {
                if (answer.impact === "Negativ") {
                    if (answer.changeability === null) {
                        answered = false;
                    }
                }
                if (!answer.fact) {
                    if (answer.probability === null) {
                        answered = false;
                    }
                }
                setCollapsed(answered);
            }
        }
    }

    useEffect(() => {
        initInput();
        setInit(false);
    }, []);

    useEffect(() => {
        if (!init) {
            if (shouldSkipEffect.current)
                shouldSkipEffect.current = false;
            else
                submitAnswer();
        }
    }, [impact, fact, scope, scale, changeability, probability, strategies]);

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
                full_topic_id: answer.full_topic_id,
                type: type,
                impact: impact === "Positiv" ? "POSITIVE" : "NEGATIVE",
                fact: fact,
                scale: scale,
                scope: scope,
                changeability: changeability,
                probability: probability,
                strategies: strategies,
                place: place,
                comment: comment
            });
        } else {
            result = await postRating({
                id: null,
                full_topic_id: topic.id,
                type: type,
                impact: impact === "Positiv" ? "POSITIVE" : "NEGATIVE",
                fact: fact,
                scale: scale !== null ? scale : null,
                scope: scope !== null ? scale : null,
                changeability: changeability !== null ? scale : null,
                probability: probability !== null ? scale : null,
                strategies: strategies,
                place: place,
                comment: comment
            });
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
        setType("Finanzielle Wesentlichkeit")
        setImpact("Positiv");
        setFact(false);
        setScale(null);
        setScope(null);
        setChangeability(null);
        setProbability(null);
        setStrategies(false);
        setPlace(null)
        setComment(null);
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
                    <div className={"wide-dropdown"}>
                        Wesentlichkeit
                        <Dropdown
                            options={["Finanzielle Wesentlichkeit", "Wesentlichkeit der Auswirkungen"]}
                            onChange={(e) => {
                                setType(e.value);
                                submitAnswer();
                            }}
                            value={type === "Finanzielle Wesentlichkeit" ? "Finanziell" : "Auswirkungen"}
                        />
                    </div>
                    <div className={"answer-input"}>
                        Auswirkung
                        <Dropdown
                            options={["Positiv", "Negativ"]}
                            onChange={(e) => setImpact(e.value)}
                            value={impact}
                        />
                    </div>

                    <div className={"answer-input"}>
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

                    <div className={"answer-input"}>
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

                    <div className={"answer-input"}>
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

                    <div className={"answer-input"}>
                        Unabänderlichkeit (1-5)
                        <input
                            value={changeability || ''}
                            placeholder={impact === "Positiv" ? "" : "Bitte angeben"}
                            type={"number"}
                            disabled={impact === "Positiv"}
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

                    <div className={"answer-input"}>
                        Wahrscheinlichkeit (in %)
                        <input
                            value={probability || ''}
                            placeholder={fact ? "" : "Bitte angeben"}
                            type={"number"}
                            disabled={fact}
                            min={0}
                            max={100}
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

                    <div className={"answer-input"}>
                        Existieren bereits Strategien?
                        <Dropdown
                            options={["Ja", "Nein"]}
                            onChange={(e) => {
                                if (e.value === "Ja")
                                    setStrategies(true);
                                else
                                    setStrategies(false);
                            }}
                            value={strategies ? "Ja" : "Nein"}
                        />
                    </div>

                    <div className={"answer-input"}>
                        Ort in der Wertschöpfungskette
                        <input
                            value={place || ''}
                            placeholder={"Bitte angeben"}
                            type={"text"}
                            onChange={(e) => setPlace(e.target.value)}
                            onBlur={() => {
                                if (place !== null) {
                                    submitAnswer();
                                }
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    if (place !== null) {
                                        submitAnswer();
                                    }
                                }
                            }}
                        />
                    </div>

                    <div className={"answer-input"}>
                        Kommentar (optional)
                        <input
                            value={comment || ''}
                            placeholder={"Kommentar"}
                            type={"text"}
                            onChange={(e) => setComment(e.target.value)}
                            onBlur={() => {
                                if (comment !== null) {
                                    submitAnswer();
                                }
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    if (comment !== null) {
                                        submitAnswer();
                                    }
                                }
                            }}
                        />
                    </div>

                    <div className={"flex flex-row w-1/12"}>
                        <button onClick={delAnswer}>
                            <FontAwesomeIcon icon={faTrash} title={"Antwort löschen"}/>
                        </button>
                        <span className={"w-10"}>
                        {message}
                        </span>
                    </div>
                </div>
            }
        </div>
    )
}