import React, {useEffect, useState} from "react";
import Dropdown from "react-dropdown";
import {NumberInput} from "@/components/Rating/NumberInput/NumberInput";
import "./RatingField.css";
import TextareaAutosize from "react-textarea-autosize";
import {Help} from "@/components/Help/Help";

export let RatingField = (props: {
    iro: iro,
    rating: rating | undefined,
    updateRating: (rating: rating) => void
}) => {
    const [init, setInit] = useState(false);
    const [isRisk, setIsRisk] = useState<boolean>(props.iro.type.includes("Risiko"));
    const [financialImpact, setFinancialImpact] = useState<number | "">("");
    const [financialProbability, setFinancialProbability] = useState<number | "">("");

    const [isPositive, setIsPositive] = useState<boolean>(false);
    const [isReality, setIsReality] = useState<boolean>(false);

    const [impactProbability, setImpactProbability] = useState<number | "">("");
    const [impactExtent, setImpactExtent] = useState<number | "">("");
    const [impactScope, setImpactScope] = useState<number | "">("");

    const [impactSeverity, setImpactSeverity] = useState<number | "">("");
    const [impactImmutability, setImpactImmutability] = useState<number | "">("");

    const [timing, setTiming] = useState<string[]>([]);
    const [chain, setChain] = useState<string>("");
    const [comment, setComment] = useState<string>("");

    useEffect(() => {
        initState();
    }, [props.iro, props.rating]);

    useEffect(() => {
        if (!init) {
            setInit(true);
            return
        }
        onChange();
    }, [isPositive, isReality]);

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

    const handleTimingChange = (value: string) => {
        setTiming(prev => {
            if (prev.includes(value)) {
                return prev.filter(item => item !== value);
            } else {
                return [...prev, value];
            }
        });
    };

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
            setTiming(props.rating.timing ?? []);
            setComment(props.rating.comment ?? "");
            setChain(props.rating.chain ?? "");
        } else {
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
            setTiming([]);
            setComment("");
            setChain("");
        }
    }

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

            timing: timing.length > 0 ? timing : undefined,
            comment: comment,
            chain: chain
        })
    }

    const handleFinancialImpact = createNumberInputHandler(setFinancialImpact, 1, 5);
    const handleFinancialProbability = createNumberInputHandler(setFinancialProbability, 0, 100);
    const handleImpactProbability = createNumberInputHandler(setImpactProbability, 0, 100);
    const handleImpactExtent = createNumberInputHandler(setImpactExtent, 1, 5);
    const handleImpactScope = createNumberInputHandler(setImpactScope, 1, 5);
    const handleImpactSeverity = createNumberInputHandler(setImpactSeverity, 1, 5);
    const handleImpactImmutability = createNumberInputHandler(setImpactImmutability, 1, 5);

    function renderTimingSection() {
        return (
                <div className="timing-section">
                    <div className="checkbox-group">
                        <label className="checkbox-label">
                            <input
                                    type="checkbox"
                                    checked={timing.includes("short-term")}
                                    onChange={() => handleTimingChange("short-term")}
                                    onBlur={onChange}
                            />
                            <span>Kurzfristig</span>
                        </label>
                        <label className="checkbox-label">
                            <input
                                    type="checkbox"
                                    checked={timing.includes("medium-term")}
                                    onChange={() => handleTimingChange("medium-term")}
                                    onBlur={onChange}
                            />
                            <span>Mittelfristig</span>
                        </label>
                        <label className="checkbox-label">
                            <input
                                    type="checkbox"
                                    checked={timing.includes("long-term")}
                                    onChange={() => handleTimingChange("long-term")}
                                    onBlur={onChange}
                            />
                            <span>Langfristig</span>
                        </label>
                    </div>
                </div>
        )
    }

    return (
            <div className="rating-field-container">
                {
                    props.iro.type.includes("Auswirkung") ? (
                            <div className="rating-section">
                                <h3>Auswirkungswesentlichkeit</h3>
                                <b>Art des IROs:</b>
                                <div className="input-row">
                                    <div className="dropdown-container">
                                        <Dropdown
                                                value={isPositive ? "Positiv" : "Negativ"}
                                                onChange={(e) => setIsPositive(e.value === "Positiv")}
                                                options={["Positiv", "Negativ"]}
                                        />
                                    </div>
                                    <div className="dropdown-container">
                                        <Dropdown
                                                value={isReality ? "Tatsächlich" : "Potenziell"}
                                                onChange={(e) => setIsReality(e.value === "Tatsächlich")}
                                                options={["Tatsächlich", "Potenziell"]}
                                        />
                                    </div>
                                </div>
                                <b>Zeithorizont (optional):</b>
                                {renderTimingSection()}
                                <b>Bewertung:</b>
                                <div className="input-row" style={{justifyContent: "center"}}>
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
                                                    <div className="negative-impact-fields">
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
                                                            label="Eintrittswahrscheinlichkeit"
                                                            value={impactProbability}
                                                            onChange={handleImpactProbability}
                                                            min={0}
                                                            max={100}
                                                            step={1}
                                                            placeholder={"0 - 100%"}
                                                            onBlur={onChange}
                                                    />
                                            )
                                    }
                                </div>
                            </div>
                    ) : (
                            <div className="rating-section">
                                <h3>Finanzielle Wesentlichkeit</h3>
                                <b>Art des IROs:</b>
                                <div className="input-row">
                                    <div className="dropdown-container">
                                        <Dropdown
                                                value={isPositive ? "Positiv" : "Negativ"}
                                                onChange={(e) => setIsPositive(e.value === "Positiv")}
                                                options={["Positiv", "Negativ"]}
                                        />
                                    </div>
                                    <div className="dropdown-container">
                                        <Dropdown
                                                value={isReality ? "Tatsächlich" : "Potenziell"}
                                                onChange={(e) => setIsReality(e.value === "Tatsächlich")}
                                                options={["Tatsächlich", "Potenziell"]}
                                        />
                                    </div>
                                </div>
                                <b>Zeithorizont (optional):</b>
                                {renderTimingSection()}
                                <b>Bewertung:</b>
                                <div className="input-row" style={{justifyContent: "center"}}>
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
                                            label="Eintrittswahrscheinlichkeit"
                                            value={financialProbability}
                                            onChange={handleFinancialProbability}
                                            min={0}
                                            max={100}
                                            step={1}
                                            placeholder={"0 - 100%"}
                                            onBlur={onChange}
                                    />
                                </div>
                            </div>
                    )
                }

                <div className="rating-section">
                    <div className={"chain-header-container"}>
                        <b>
                            Wertschöpfungskette:
                            <Help
                                    message={"Vorgelagert (z.B. Lieferanten), eigene direkte Wertschöpfung, nachgelagert (z.B. Kunden)"}
                            />
                        </b>
                    </div>
                    <TextareaAutosize
                            placeholder={"Optional: Bitte geben Sie die relevanten Stufen der Wertschöpfungskette ein."}
                            onChange={(e) => {
                                setChain(e.target.value);
                            }}
                            onBlur={onChange}
                            value={chain}
                            minRows={3}
                    />
                </div>

                <div className="rating-section">
                    <b>Bemerkungen:</b>
                    <TextareaAutosize
                            placeholder={"Optional: Bitte geben Sie eine Begründung ein."}
                            onChange={(e) => {
                                setComment(e.target.value);
                            }}
                            onBlur={onChange}
                            value={comment}
                            minRows={3}
                    />
                </div>
            </div>
    )
}