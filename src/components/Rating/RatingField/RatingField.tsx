import React, {useEffect, useRef, useState} from "react";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";
import {faAngleUp} from "@fortawesome/free-solid-svg-icons/faAngleUp";
import Dropdown from 'react-dropdown';
import "./RatingField.css";
import {deleteRating, postRating, putRating} from "@/api/ratings";


export const RatingField = (props: {
    topic: full_topic
    financial_answer: rating | null,
    effect_answer: rating | null
}) => {
    let [topic] = useState(props.topic);
    let [answer, setAnswer] = useState([props.effect_answer, props.financial_answer]);
    let [impact, setImpact] = useState("Positiv");
    let [fact, setFact] = useState(false);
    let [scale, setScale] = useState<number | null>(null);
    let [scope, setScope] = useState<number | null>(null);
    let [changeability, setChangeability] = useState<number | null>(null);
    let [probability, setProbability] = useState<number | null>(null);
    let [strategies, setStrategies] = useState(false);
    let [place, setPlace] = useState<string | null>(null);
    let [comment, setComment] = useState<string | null>(null);

    let [financialScale, setFinancialScale] = useState<number | null>(null);
    let [financialProbability, setFinancialProbability] = useState<number | null>(null);
    let [financialPlace, setFinancialPlace] = useState<string | null>(null);
    let [financialComment, setFinancialComment] = useState<string | null>(null);

    let [message, setMessage] = useState("");
    let [collapsed, setCollapsed] = useState(false);
    let [init, setInit] = useState(true);
    const shouldSkipEffect = useRef(false);

    function initInput() {
        let effect_answer = answer[0];
        let financial_answer = answer[1];


        if (financial_answer !== null) {
            if (financial_answer.scale !== null)
                setFinancialScale(financial_answer.scale);
            if (financial_answer.probability !== null)
                setFinancialProbability(financial_answer.probability);
            if (financial_answer.place !== null)
                setFinancialPlace(financial_answer.place);
            if (financial_answer.comment !== null)
                setFinancialComment(financial_answer.comment);
        }

        if (effect_answer !== null) {
            if (effect_answer.impact !== null)
                setImpact(effect_answer.impact === "POSITIVE" ? "Positiv" : "Negativ")
            if (effect_answer.fact !== null)
                setFact(effect_answer.fact);
            if (effect_answer.scale !== null)
                setScale(effect_answer.scale);
            if (effect_answer.scope !== null)
                setScope(effect_answer.scope);
            if (effect_answer.changeability !== null)
                setChangeability(effect_answer.changeability);
            if (effect_answer.probability !== null)
                setProbability(effect_answer.probability);
            if (effect_answer.strategies !== null)
                setStrategies(effect_answer.strategies);
            if (effect_answer.place !== null)
                setPlace(effect_answer.place);
            if (effect_answer.comment !== null)
                setComment(effect_answer.comment);

            let answered = true;

            if (effect_answer.scope !== null && effect_answer.scale !== null && effect_answer.strategies !== null && financial_answer !== null) {
                if (effect_answer.impact === "Negativ") {
                    if (effect_answer.changeability === null) {
                        answered = false;
                    }
                }
                if (!effect_answer.fact) {
                    if (effect_answer.probability === null) {
                        answered = false;
                    }
                }
                if (financial_answer.probability === null || financial_answer.scale === null) {
                    answered = false;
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
                submitEffectAnswer();
        }
    }, [impact, fact, scope, scale, changeability, probability, strategies]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setMessage("");
        }, 3000);
        return () => clearTimeout(timer);
    }, [message]);

    async function submitEffectAnswer() {
        let result;
        let effect_answer = answer[0];

        if (effect_answer !== null) {
            result = await putRating({
                id: effect_answer.id,
                full_topic_id: effect_answer.full_topic_id,
                type: 'Wesentlichkeit der Auswirkungen',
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
                type: 'Wesentlichkeit der Auswirkungen',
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
            setAnswer([result, answer[1]]);
        } else {
            setMessage("Fehler beim Speichern der Antwort");
        }
    }

    async function submitFinancialAnswer() {
        let result;
        let financial_answer = answer[1];

        if (financial_answer !== null) {
            result = await putRating({
                id: financial_answer.id,
                full_topic_id: financial_answer.full_topic_id,
                type: 'Finanzielle Wesentlichkeit',
                impact: null,
                fact: null,
                scale: financialScale,
                scope: null,
                changeability: null,
                probability: financialProbability,
                strategies: null,
                place: financialPlace,
                comment: financialComment
            });
        } else {
            result = await postRating({
                id: null,
                full_topic_id: topic.id,
                type: 'Finanzielle Wesentlichkeit',
                impact: null,
                fact: null,
                scale: financialScale,
                scope: null,
                changeability: null,
                probability: financialProbability,
                strategies: null,
                place: financialPlace,
                comment: financialComment
            });
        }

        if (Object.keys(result).length !== 0) {
            setMessage("Gespeichert");
            setAnswer([answer[0], result]);
        } else {
            setMessage("Fehler beim Speichern der Antwort");
        }
    }

    async function delAnswer(type: number) {
        shouldSkipEffect.current = true;

        let result = null;
        let current_answer = answer[type];

        if (current_answer !== null && current_answer.id !== null)
            result = await deleteRating(current_answer.id);

        if (result !== null && result === 200) {
            setMessage("Gelöscht");
        } else if (result !== null) {
            setMessage("Fehler beim Löschen der Antwort");
        }

        if (type === 0) {
            setAnswer([null, answer[1]]);
            setImpact("Positiv");
            setFact(false);
            setScale(null);
            setScope(null);
            setChangeability(null);
            setProbability(null);
            setStrategies(false);
            setPlace(null)
            setComment(null);
        } else {
            setAnswer([answer[0], null]);
            setFinancialProbability(null);
            setFinancialScale(null);
        }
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
                        <div className={"flex flex-col w-[100%]"}>
                            <div className={"answer-field"}>
                                <div className={"rating-type"}>
                                    <b>Wesentlichkeit der Auswirkungen</b>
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
                                                    submitEffectAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (scale !== null) {
                                                        submitEffectAnswer();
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
                                                    submitEffectAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (scope !== null) {
                                                        submitEffectAnswer();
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
                                                    submitEffectAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (changeability !== null) {
                                                        submitEffectAnswer();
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
                                                    submitEffectAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (probability !== null) {
                                                        submitEffectAnswer();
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
                                                    submitEffectAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (place !== null) {
                                                        submitEffectAnswer();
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
                                                    submitEffectAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (comment !== null) {
                                                        submitEffectAnswer();
                                                    }
                                                }
                                            }}
                                    />
                                </div>

                                <div className={"flex flex-row w-1/12"}>
                                    <button onClick={() => delAnswer(0)}>
                                        <FontAwesomeIcon icon={faTrash} title={"Antwort löschen"}/>
                                    </button>
                                </div>
                            </div>

                            <div className={"answer-financial-field"}>
                                <div className={"rating-type"}>
                                    <b>Finanzielle Wesentlichkeit</b>
                                </div>
                                <div className={"answer-input"}>
                                    Ausmaß (1-5)
                                    <input
                                            value={financialScale || ''}
                                            placeholder={"Bitte angeben"}
                                            type={"number"}
                                            min={1}
                                            max={5}
                                            onChange={(e) => setFinancialScale(e.target.valueAsNumber)}
                                            onBlur={() => {
                                                if (financialScale !== null) {
                                                    submitFinancialAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (financialScale !== null) {
                                                        submitFinancialAnswer();
                                                    }
                                                }
                                            }}
                                    />
                                </div>
                                <div className={"answer-input"}>
                                    Wahrscheinlichkeit (in %)
                                    <input
                                            value={financialProbability || ''}
                                            placeholder={"Bitte angeben"}
                                            type={"number"}
                                            disabled={fact}
                                            min={0}
                                            max={100}
                                            step={0.01}
                                            onChange={(e) => setFinancialProbability(e.target.valueAsNumber)}
                                            onBlur={() => {
                                                if (financialProbability !== null) {
                                                    submitFinancialAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (financialProbability !== null) {
                                                        submitFinancialAnswer();
                                                    }
                                                }
                                            }}
                                    />
                                </div>

                                <div className={"answer-input"}>
                                    Ort in der Wertschöpfungskette
                                    <input
                                            value={financialPlace || ''}
                                            placeholder={"Bitte angeben"}
                                            type={"text"}
                                            onChange={(e) => setFinancialPlace(e.target.value)}
                                            onBlur={() => {
                                                if (financialPlace !== null) {
                                                    submitFinancialAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (financialPlace !== null) {
                                                        submitFinancialAnswer();
                                                    }
                                                }
                                            }}
                                    />
                                </div>

                                <div className={"answer-input"}>
                                    Kommentar (optional)
                                    <input
                                            value={financialComment || ''}
                                            placeholder={"Kommentar"}
                                            type={"text"}
                                            onChange={(e) => setFinancialComment(e.target.value)}
                                            onBlur={() => {
                                                if (financialComment !== null) {
                                                    submitFinancialAnswer();
                                                }
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    if (financialComment !== null) {
                                                        submitFinancialAnswer();
                                                    }
                                                }
                                            }}
                                    />
                                </div>
                                <button onClick={() => delAnswer(1)}>
                                    <FontAwesomeIcon icon={faTrash} title={"Antwort löschen"}/>
                                </button>
                            </div>


                            <span className={"w-[100%] min-h-[50px] text-center"}>
                        {message}
                        </span>
                        </div>
                }
            </div>
    )
}