import React, {useState} from "react";
import Dropdown from "react-dropdown";


export let RatingField = (props: {
    iro: iro,
    rating: rating | undefined,
    updateRating: (rating: rating) => void
}) => {
    let [isRisk, setIsRisk] = useState<boolean>(false);
    let [financialImpact, setFinancialImpact] = useState<number>(1);
    let [financialProbability, setFinancialProbability] = useState<number>(0);

    let [isPositive, setIsPositive] = useState<boolean>(false);
    let [isReality, setIsReality] = useState<boolean>(false);

    let [impactProbability, setImpactProbability] = useState<number>(0);
    let [impactExtent, setImpactExtent] = useState<number>(1);
    let [impactScope, setImpactScope] = useState<number>(1);

    let [impactSeverity, setImpactSeverity] = useState<number>(1);
    let [impactImmutability, setImpactImmutability] = useState<number>(1);

    function initState() {
        if (props.rating !== undefined) {

        }
    }

    return (
            <div className={"h-full w-full flex flex-col text-center"}>
                <div className={"flex flex-col justify-center w-full h-auto"}>
                    <b>Finanzielle Wesentlichkeit</b>
                    <div className={"flex flex-row justify-center w-full"}>
                        <div className={"flex flex-col"}>
                            Risiko oder Chance?
                            <Dropdown
                                    value={isRisk ? "Risiko" : "Chance"}
                                    onChange={(e) => setIsRisk(e.value === "Risiko")}
                                    options={["Risiko", "Chance"]}
                            />
                        </div>
                        <div className={"flex flex-col"}>
                            Potenzielles Ausmaß
                            <input
                                    type="number"
                                    min={1}
                                    max={5}
                                    step={1}
                                    value={financialImpact ?? 1}
                                    onChange={e => setFinancialImpact(parseFloat(e.target.value))}
                            />
                        </div>
                        <div className={"flex flex-col"}>
                            Eintrittswahrscheinlichkeit
                            <input
                                    type="number"
                                    min={0}
                                    max={100}
                                    step={0.01}
                                    value={financialProbability ?? 0}
                                    onChange={e => setFinancialProbability(parseFloat(e.target.value))}
                            />
                        </div>
                    </div>
                </div>
                <div className={"flex flex-col justify-center w-auto h-auto"}>
                    <b>Auswirkungswesentlichkeit</b>
                    <div className={"flex flex-row"}>
                        <div className={"flex flex-col"}>
                            Positiv oder negativ?
                            <Dropdown
                                    value={isPositive ? "Positiv" : "Negativ"}
                                    onChange={(e) => setIsPositive(e.value === "Positiv")}
                                    options={["Positiv", "Negativ"]}
                            />
                        </div>
                        <div className={"flex flex-col"}>
                            Tatsächlich oder potenziell?
                            <Dropdown
                                    value={isReality ? "Tatsächlich" : "Potenziell"}
                                    onChange={(e) => setIsReality(e.value === "Tatsächlich")}
                                    options={["Tatsächlich", "Potenziell"]}
                            />
                        </div>
                        <div className={"flex flex-col"}>
                            Ausmaß
                            <input
                                    type="number"
                                    min={1}
                                    max={5}
                                    step={1}
                                    value={impactExtent ?? 1}
                                    onChange={e => setImpactExtent(parseFloat(e.target.value))}
                            />
                        </div>
                        <div className={"flex flex-col"}>
                            Umfang
                            <input
                                    type="number"
                                    min={1}
                                    max={5}
                                    step={1}
                                    value={impactScope ?? 1}
                                    onChange={e => setImpactScope(parseFloat(e.target.value))}
                            />
                        </div>
                        {
                                !isPositive && (
                                        <div className={"flex flex-row"}>
                                            <div className={"flex flex-col"}>
                                                Schweregrad
                                                <input
                                                        type="number"
                                                        min={1}
                                                        max={5}
                                                        step={1}
                                                        value={impactSeverity ?? 1}
                                                        onChange={e => setImpactSeverity(parseFloat(e.target.value))}
                                                />
                                            </div>
                                            <div className={"flex flex-col"}>
                                                Unabänderlichkeit
                                                <input
                                                        type="number"
                                                        min={1}
                                                        max={5}
                                                        step={1}
                                                        value={impactImmutability ?? 1}
                                                        onChange={e => setImpactImmutability(parseFloat(e.target.value))}
                                                />
                                            </div>
                                        </div>
                                )
                        }

                        {
                                !isReality && (
                                        <div className={"flex flex-col"}>
                                            Eintrittswahrscheinlichkeit
                                            <input
                                                    type="number"
                                                    min={0}
                                                    max={100}
                                                    step={0.01}
                                                    value={impactProbability ?? 0}
                                                    onChange={e => setImpactProbability(parseFloat(e.target.value))}
                                            />
                                        </div>
                                )
                        }
                    </div>
                </div>
            </div>
    )
}