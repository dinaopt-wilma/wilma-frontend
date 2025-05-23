import React, {useEffect, useState} from "react";
import Dropdown from "react-dropdown";
import {Help} from "@/components/Help/Help";
import {NumberInput} from "@/components/Rating/NumberInput/NumberInput";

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

    const createNumberInputHandler = (
            setter: (value: number | "") => void,
            min: number,
            max: number
    ) => {
        return (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;

            if (value === "") {
                setter("");
                return;
            }

            const num = parseFloat(value);

            if (isNaN(num)) {
                return;
            }

            if (num < min) {
                setter(min);
            } else if (num > max) {
                setter(max);
            } else {
                setter(num);
            }
        };
    };

    const handleFinancialImpact = createNumberInputHandler(setFinancialImpact, 1, 5);
    const handleFinancialProbability = createNumberInputHandler(setFinancialProbability, 0, 100);
    const handleImpactProbability = createNumberInputHandler(setImpactProbability, 0, 100);
    const handleImpactExtent = createNumberInputHandler(setImpactExtent, 1, 5);
    const handleImpactScope = createNumberInputHandler(setImpactScope, 1, 5);
    const handleImpactSeverity = createNumberInputHandler(setImpactSeverity, 1, 5);
    const handleImpactImmutability = createNumberInputHandler(setImpactImmutability, 1, 5);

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
                {
                        !props.iro.type.includes("Auswirkung") && (
                                <div className={"flex flex-col justify-center w-full h-auto flex-wrap pt-10"}>
                                    <div className={"flex flex-row items-center justify-center w-full"}>
                                        <b>Finanzielle Wesentlichkeit </b>
                                        <Help message={helpMessages.finanzielle_wesentlichkeit}/>
                                    </div>
                                    <div className={"flex flex-row justify-center w-full"}>
                                        <NumberInput
                                                label="Potenzielles Ausmaß"
                                                value={financialImpact}
                                                onChange={handleFinancialImpact}
                                                min={1}
                                                max={5}
                                                step={1}
                                        />
                                        <NumberInput
                                                label="Eintrittswahrscheinlichkeit (in %)"
                                                value={financialProbability}
                                                onChange={handleFinancialProbability}
                                                min={0}
                                                max={100}
                                                step={0.01}
                                                onBlur={onChange}
                                        />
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
                                        <NumberInput
                                                label="Ausmaß"
                                                value={impactExtent}
                                                onChange={handleImpactExtent}
                                                min={1}
                                                max={5}
                                                step={1}
                                        />
                                        <NumberInput
                                                label="Umfang"
                                                value={impactScope}
                                                onChange={handleImpactScope}
                                                min={1}
                                                max={5}
                                                step={1}
                                        />
                                        {
                                                !isPositive && (
                                                        <div className={"flex flex-row"}>
                                                            <NumberInput
                                                                    label="Schweregrad"
                                                                    value={impactSeverity}
                                                                    onChange={handleImpactSeverity}
                                                                    min={1}
                                                                    max={5}
                                                                    step={1}
                                                            />
                                                            <NumberInput
                                                                    label="Unabänderlichkeit"
                                                                    value={impactImmutability}
                                                                    onChange={handleImpactImmutability}
                                                                    min={1}
                                                                    max={5}
                                                                    step={1}
                                                            />
                                                        </div>
                                                )
                                        }

                                        {
                                                !isReality && (
                                                        <NumberInput
                                                                label="Eintrittswahrscheinlichkeit (in %)"
                                                                value={impactProbability}
                                                                onChange={handleImpactProbability}
                                                                min={0}
                                                                max={100}
                                                                step={0.01}
                                                                onBlur={onChange}
                                                        />
                                                )
                                        }
                                    </div>
                                </div>
                        )
                }
            </div>
    )
}