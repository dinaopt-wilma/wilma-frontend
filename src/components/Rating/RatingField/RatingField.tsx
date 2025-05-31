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
    let [financialImpact, setFinancialImpact] = useState<number | "">("");
    let [financialProbability, setFinancialProbability] = useState<number | "">("");

    let [isPositive, setIsPositive] = useState<boolean>(false);
    let [isReality, setIsReality] = useState<boolean>(false);

    let [impactProbability, setImpactProbability] = useState<number | "">("");
    let [impactExtent, setImpactExtent] = useState<number | "">("");
    let [impactScope, setImpactScope] = useState<number | "">("");

    let [impactSeverity, setImpactSeverity] = useState<number | "">("");
    let [impactImmutability, setImpactImmutability] = useState<number | "">("");

    const [comment, setComment] = useState<string>();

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
            setFinancialImpact(props.rating.financial_impact ?? "");
            setFinancialProbability(props.rating.financial_probability ?? "");
            setIsPositive(props.rating.is_positive ?? false);
            setIsReality(props.rating.is_reality ?? false);
            setImpactProbability(props.rating.impact_probability ?? "");
            setImpactExtent(props.rating.impact_extent ?? "");
            setImpactScope(props.rating.impact_scope ?? "");
            setImpactSeverity(props.rating.impact_severity ?? "");
            setImpactImmutability(props.rating.impact_immutability ?? "");
            setComment(props.rating.comment ?? "")
        } else {
            setDefaultState();
        }
    }

    function setDefaultState() {
        setIsRisk(props.iro.type.includes("Risiko"));
        setFinancialImpact("");
        setFinancialProbability("");
        setIsPositive(false);
        setIsReality(false);
        setImpactProbability("");
        setImpactExtent("");
        setImpactScope("");
        setImpactSeverity("");
        setImpactImmutability("");
        setComment("");
    }

    useEffect(() => {
        initState();
    }, []);

    useEffect(() => {
        initState();
    }, [props.iro, props.rating]);

    async function onChange() {
        props.updateRating({
            id: props.rating?.id ?? undefined,
            iro_id: props.iro.id!,

            is_risk: isRisk,
            financial_impact: financialImpact === "" ? undefined : financialImpact,
            financial_probability: financialProbability === "" ? undefined : financialProbability,

            is_positive: isPositive,
            is_reality: isReality,

            impact_probability: impactProbability === "" ? undefined : impactProbability,
            impact_extent: impactExtent === "" ? undefined : impactExtent,
            impact_scope: impactScope === "" ? undefined : impactScope,

            impact_severity: impactSeverity === "" ? undefined : impactSeverity,
            impact_immutability: impactImmutability === "" ? undefined : impactImmutability,

            comment: comment
        })
    }

    useEffect(() => {
        if (!init) {
            setInit(true);
            return
        }
        onChange();
    }, [isPositive, isReality]);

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
                                                placeholder={"1 - 5"}
                                                onBlur={onChange}
                                        />
                                        <NumberInput
                                                label="Eintrittswahrscheinlichkeit (in %)"
                                                value={financialProbability}
                                                onChange={handleFinancialProbability}
                                                min={0}
                                                max={100}
                                                step={0.01}
                                                placeholder={"0 - 100%"}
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
                                                placeholder={"1 - 5"}
                                                onBlur={onChange}
                                        />
                                        <NumberInput
                                                label="Umfang"
                                                value={impactScope}
                                                onChange={handleImpactScope}
                                                min={1}
                                                max={5}
                                                step={1}
                                                placeholder={"1 - 5"}
                                                onBlur={onChange}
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
                                                                    placeholder={"1 - 5"}
                                                                    onBlur={onChange}
                                                            />
                                                            <NumberInput
                                                                    label="Unabänderlichkeit"
                                                                    value={impactImmutability}
                                                                    onChange={handleImpactImmutability}
                                                                    min={1}
                                                                    max={5}
                                                                    step={1}
                                                                    placeholder={"1 - 5"}
                                                                    onBlur={onChange}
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
                                                                placeholder={"0 - 100%"}
                                                                onBlur={onChange}
                                                        />
                                                )
                                        }
                                    </div>
                                </div>
                        )
                }

                <div className={"mt-10"}>
                    <div><b>Kommentar</b></div>
                    <textarea
                            placeholder={"Bitte geben Sie eine Begründung ein!"}
                            className={"mt-5"}
                            style={{boxShadow: "var(--bs-base)"}}
                            onChange={(e) => {
                                setComment(e.target.value);
                            }}
                            onBlur={onChange}
                            value={comment}
                            rows={4}
                            cols={50}
                    />
                </div>

            </div>
    )
}