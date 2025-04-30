import React, {useEffect, useState} from "react";
import Dropdown from "react-dropdown";
import {Help} from "@/components/Help/Help";

const helpMessages = {
    "auswirkungswesentlichkeit": "Ein Nachhaltigkeitsaspekt ist hinsichtlich der Auswirkungen wesentlich, wenn er sich " +
            "auf die kurz-, mittel- und langfristigen wesentlichen tatsächlichen oder potenziellen, positiven oder " +
            "negativen Auswirkungen des Unternehmens auf Menschen oder die Umwelt bezieht. Ein wesentlicher " +
            "Nachhaltigkeitsaspekt aus der Wirkungsperspektive umfasst Auswirkungen im Zusammenhang mit der eigenen " +
            "Geschäftstätigkeit und der vor- und nachgelagerten Wertschöpfungskette des Unternehmens, auch durch seine " +
            "Produkte und Dienstleistungen sowie durch seine Geschäftsbeziehungen.",
    "finanzielle_wesentlichkeit": "Nachhaltigkeitsaspekte sind aus finanzieller Sicht wesentlich, wenn sie Risiken oder " +
            "Chancen mit sich bringen, die sich kurz-, mittel- oder langfristig auf die Finanzlage, die Ertragslage, die " +
            "Zahlungsströme, den Zugang zu Finanzmitteln oder die Kapitalkosten des Unternehmens auswirken (oder nach " +
            "vernünftigem Ermessen davon ausgegangen werden kann)."
}


export let RatingField = (props: {
    iro: iro,
    rating: rating | undefined,
    updateRating: (rating: rating) => void
}) => {
    let [init, setInit] = useState(false);
    let [isRisk, setIsRisk] = useState<boolean>(props.iro.type.includes("Risiko"));
    let [financialImpact, setFinancialImpact] = useState<number | "">(1);
    let [financialProbability, setFinancialProbability] = useState<number | "">(0);

    let [isPositive, setIsPositive] = useState<boolean>(false);
    let [isReality, setIsReality] = useState<boolean>(false);

    let [impactProbability, setImpactProbability] = useState<number | "">(0);
    let [impactExtent, setImpactExtent] = useState<number | "">(1);
    let [impactScope, setImpactScope] = useState<number | "">(1);

    let [impactSeverity, setImpactSeverity] = useState<number | "">(1);
    let [impactImmutability, setImpactImmutability] = useState<number | "">(1);

    function initState() {
        if (props.rating !== undefined) {
            setIsRisk(props.iro.type.includes("Risiko"));
            setFinancialImpact(props.rating.financial_impact ?? 1);
            setFinancialProbability(props.rating.financial_probability ?? 0);
            setIsPositive(props.rating.is_positive ?? false);
            setIsReality(props.rating.is_reality ?? false);
            setImpactProbability(props.rating.impact_probability ?? 0);
            setImpactExtent(props.rating.impact_extent ?? 1);
            setImpactScope(props.rating.impact_scope ?? 1);
            setImpactSeverity(props.rating.impact_severity ?? 1);
            setImpactImmutability(props.rating.impact_immutability ?? 1);
        } else {
            setDefaultState();
        }
    }

    function setDefaultState() {
        setIsRisk(props.iro.type.includes("Risiko"));
        setFinancialImpact(1);
        setFinancialProbability(0);
        setIsPositive(false);
        setIsReality(false);
        setImpactProbability(0);
        setImpactExtent(1);
        setImpactScope(1);
        setImpactSeverity(1);
        setImpactImmutability(1);
    }

    useEffect(() => {
        initState();
    }, []);

    useEffect(() => {
        initState();
    }, [props.iro, props.rating]);

    async function onChange() {
        if (
                financialImpact === "" || financialProbability === "" || impactProbability === "" || impactExtent === ""
                || impactScope === "" || impactSeverity === "" || impactImmutability === ""
        ) {
            return;
        }

        props.updateRating({
            id: props.rating?.id ?? undefined,
            iro_id: props.iro.id!,

            is_risk: isRisk,
            financial_impact: financialImpact,
            financial_probability: financialProbability,

            is_positive: isPositive,
            is_reality: isReality,

            impact_probability: impactProbability,
            impact_extent: impactExtent,
            impact_scope: impactScope,

            impact_severity: impactSeverity,
            impact_immutability: impactImmutability
        })
    }

    useEffect(() => {
        if (!init) {
            setInit(true);
            return
        }
        onChange();
    }, [isRisk, financialImpact, isPositive, isReality, impactExtent, impactScope, impactSeverity, impactImmutability]);

    return (
            <div className={"h-full w-full flex flex-col text-center content-between items-center pt-20"}>
                <div className={"flex flex-row items-center"}>
                    Ausmaß, Umfang, Schweregrad und Unabänderlichkeit sind von 1-5 zu bewerten.
                </div>

                {
                        !props.iro.type.includes("Auswirkung") && (
                                <div className={"flex flex-col justify-center w-full h-auto flex-wrap pt-10"}>
                                    <div className={"flex flex-row items-center justify-center w-full"}>
                                        <b>Finanzielle Wesentlichkeit </b>
                                        <Help message={helpMessages.finanzielle_wesentlichkeit}/>
                                    </div>
                                    <div className={"flex flex-row justify-center w-full"}>
                                        <div className={"flex flex-col p-5"}>
                                            Risiko oder Chance?
                                            <Dropdown
                                                    value={isRisk ? "Risiko" : "Chance"}
                                                    onChange={(e) => setIsRisk(e.value === "Risiko")}
                                                    options={["Risiko", "Chance"]}
                                            />
                                        </div>
                                        <div className={"flex flex-col p-5"}>
                                            Potenzielles Ausmaß
                                            <input
                                                    type="number"
                                                    min={1}
                                                    max={5}
                                                    step={1}
                                                    value={financialImpact ?? ""}
                                                    onChange={e => {
                                                        let value = e.target.value;

                                                        if (value === "") {
                                                            setFinancialImpact("");
                                                            return;
                                                        }

                                                        let num = parseFloat(value);
                                                        if (1 <= num && num <= 5)
                                                            setFinancialImpact(num);
                                                        else if (num < 1)
                                                            setFinancialImpact(1);
                                                        else if (num > 5)
                                                            setFinancialImpact(5);
                                                    }}
                                            />
                                        </div>
                                        <div className={"flex flex-col p-5"}>
                                            Eintrittswahrscheinlichkeit (in %)
                                            <input
                                                    type="number"
                                                    min={0}
                                                    max={100}
                                                    step={0.01}
                                                    value={financialProbability ?? ""}
                                                    onChange={e => {
                                                        let value = e.target.value;

                                                        if (value === "") {
                                                            setFinancialProbability("");
                                                            return;
                                                        }

                                                        let num = parseFloat(value);
                                                        if (0 <= num && num <= 100)
                                                            setFinancialProbability(num);
                                                        else if (num < 0)
                                                            setFinancialProbability(0);
                                                        else if (num > 100)
                                                            setFinancialProbability(100);
                                                    }}
                                                    onBlur={onChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                        )}
                {
                        props.iro.type.includes("Auswirkung") && (
                                <div className={"flex flex-col justify-center w-auto h-auto pt-10"}>
                                    <div className={"flex flex-row items-center justify-center w-full"}>
                                        <b>Auswirkungswesentlichkeit</b>
                                        <Help message={helpMessages.auswirkungswesentlichkeit}/>
                                    </div>
                                    <div className={"flex flex-row justify-center w-full"}>
                                        <div className={"flex flex-col p-5"}>
                                            Positiv oder negativ?
                                            <Dropdown
                                                    value={isPositive ? "Positiv" : "Negativ"}
                                                    onChange={(e) => setIsPositive(e.value === "Positiv")}
                                                    options={["Positiv", "Negativ"]}
                                            />
                                        </div>
                                        <div className={"flex flex-col p-5"}>
                                            Tatsächlich oder potenziell?
                                            <Dropdown
                                                    value={isReality ? "Tatsächlich" : "Potenziell"}
                                                    onChange={(e) => setIsReality(e.value === "Tatsächlich")}
                                                    options={["Tatsächlich", "Potenziell"]}
                                            />
                                        </div>
                                    </div>
                                    <div className={"flex flex-row justify-center w-full"}>
                                        <div className={"flex flex-col p-5"}>
                                            Ausmaß
                                            <input
                                                    type="number"
                                                    min={1}
                                                    max={5}
                                                    step={1}
                                                    value={impactExtent ?? ""}
                                                    onChange={e => {
                                                        let value = e.target.value;

                                                        if (value === "") {
                                                            setImpactExtent("");
                                                            return;
                                                        }

                                                        let num = parseFloat(value);

                                                        if (1 <= num && num <= 5)
                                                            setImpactExtent(num);
                                                        else if (num < 1)
                                                            setImpactExtent(1);
                                                        else if (num > 5)
                                                            setImpactExtent(5);
                                                    }}
                                            />
                                        </div>
                                        <div className={"flex flex-col p-5"}>
                                            Umfang
                                            <input
                                                    type="number"
                                                    min={1}
                                                    max={5}
                                                    step={1}
                                                    value={impactScope ?? ""}
                                                    onChange={e => {
                                                        let value = e.target.value;

                                                        if (value === "") {
                                                            setImpactScope("");
                                                            return;
                                                        }

                                                        let num = parseFloat(value);

                                                        if (1 <= num && num <= 5)
                                                            setImpactScope(num);
                                                        else if (num < 1)
                                                            setImpactScope(1);
                                                        else if (num > 5)
                                                            setImpactScope(5);
                                                    }}
                                            />
                                        </div>
                                        {
                                                !isPositive && (
                                                        <div className={"flex flex-row"}>
                                                            <div className={"flex flex-col p-5"}>
                                                                Schweregrad
                                                                <input
                                                                        type="number"
                                                                        min={1}
                                                                        max={5}
                                                                        step={1}
                                                                        value={impactSeverity ?? ""}
                                                                        onChange={e => {
                                                                            let value = e.target.value;

                                                                            if (value === "") {
                                                                                setImpactSeverity("");
                                                                                return;
                                                                            }

                                                                            let num = parseFloat(value);

                                                                            if (1 <= num && num <= 5)
                                                                                setImpactSeverity(num);
                                                                            else if (num < 1)
                                                                                setImpactSeverity(1);
                                                                            else if (num > 5)
                                                                                setImpactSeverity(5);
                                                                        }}
                                                                />
                                                            </div>
                                                            <div className={"flex flex-col p-5"}>
                                                                Unabänderlichkeit
                                                                <input
                                                                        type="number"
                                                                        min={1}
                                                                        max={5}
                                                                        step={1}
                                                                        value={impactImmutability ?? ""}
                                                                        onChange={e => {
                                                                            let value = e.target.value;

                                                                            if (value === "") {
                                                                                setImpactImmutability("");
                                                                                return;
                                                                            }

                                                                            let num = parseFloat(value);

                                                                            if (1 <= num && num <= 5)
                                                                                setImpactImmutability(num);
                                                                            else if (num < 1)
                                                                                setImpactImmutability(1);
                                                                            else if (num > 5)
                                                                                setImpactImmutability(5);
                                                                        }}
                                                                />
                                                            </div>
                                                        </div>
                                                )
                                        }

                                        {
                                                !isReality && (
                                                        <div className={"flex flex-col p-5"}>
                                                            Eintrittswahrscheinlichkeit (in %)
                                                            <input
                                                                    type="number"
                                                                    min={0}
                                                                    max={100}
                                                                    step={0.01}
                                                                    value={impactProbability ?? ""}
                                                                    onChange={e => {
                                                                        let value = e.target.value;

                                                                        if (value === "") {
                                                                            setImpactProbability("");
                                                                            return;
                                                                        }

                                                                        let num = parseFloat(value);
                                                                        if (0 <= num && num <= 100)
                                                                            setImpactProbability(num);
                                                                        else if (num < 0)
                                                                            setImpactProbability(0);
                                                                        else if (num > 100)
                                                                            setImpactProbability(100);
                                                                    }}
                                                                    onBlur={onChange}
                                                            />
                                                        </div>
                                                )
                                        }
                                    </div>
                                </div>
                        )
                }
            </div>
    )
}