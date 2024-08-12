import React, {FC, useEffect, useState} from "react";
import {deleteKPIRating, getARsForKPI, getKPIsForTopic, getMDRsForKPI, postKPIRating, putKPIRating} from "@/api/kpis";
import "./KPIView.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck} from "@fortawesome/free-solid-svg-icons";

interface KPIViewProps {
    topic: full_topic,
    kpis: baseKPI[] | null
}

export const KPIView: FC<KPIViewProps> = (props) => {
    let [kpis, setKpis] = useState<baseKPI[] | chosenKPI[] | null>(null);
    let [selected, setSelected] = useState<baseKPI | chosenKPI | null>(null);
    let [answer, setAnswer] = useState<string>("");
    let [mdrs, setMdrs] = useState<mdr[] | null>(null);
    let [ars, setArs] = useState<ar[] | null>(null);

    useEffect(() => {
        if (props.kpis === null) {
            getKPIsForTopic(props.topic).then(r => {
                // @ts-ignore
                setKpis(r.sort(function (a: chosenKPI, b: chosenKPI) {
                    return a.KPI.id > b.KPI.id
                }));

                if (r.length > 0) {
                    setSelected(r[0]);
                } else {
                    setSelected(null);
                }
            });
        } else {
            // @ts-ignore
            setKpis(props.kpis.sort(function (a: baseKPI, b: baseKPI) {
                return a.KPI.id > b.KPI.id
            }));

            if (props.kpis.length > 0) {
                setSelected(props.kpis[0]);
            } else {
                setSelected(null);
            }
        }
    }, [props.topic]);

    useEffect(() => {
        if (selected) {
            getARsForKPI(selected.KPI.id).then(r => {
                if (r.length > 0)
                    setArs(r);
            });
            getMDRsForKPI(selected.KPI.id).then(r => {
                if (r.length > 0)
                    setMdrs(r);
            });
        }

        if (selected && selected.KPIRating !== null) {
            setAnswer(selected.KPIRating.answer);
        } else {
            setAnswer("");
        }
    }, [selected]);

    async function submitAnswer() {
        if (!selected || !kpis)
            return

        let newSelected: baseKPI | chosenKPI;

        if (selected.KPIRating !== null && answer !== "") {
            let response: KPI_rating = await putKPIRating({
                ...selected.KPIRating,
                answer: answer
            });

            newSelected = {
                ...selected,
                KPIRating: response
            };

            setSelected(newSelected);
        } else if (answer !== "") {
            let response = await postKPIRating({
                id: null,
                kpi_id: selected.KPI.id,
                answer: answer,
            });

            newSelected = {
                ...selected,
                KPIRating: response
            };

            setSelected(newSelected);
        } else if (selected.KPIRating !== null && selected.KPIRating.id !== null) {
            let oldID = selected.KPIRating.id;
            await deleteKPIRating(selected.KPIRating.id);

            newSelected = {
                ...selected,
                KPIRating: null
            };

            setSelected(newSelected);
        }

        let newKpis = kpis.map((kpi) => {
            if (kpi.KPI.id === newSelected.KPI.id)
                return newSelected
            else
                return kpi
        });

        setKpis(newKpis);
    }

    if (selected === null || kpis === null) return null;

    return (
        <div className={"view-container"}>
            <div className={"kpi-list"}>
                <ul>
                    {kpis.map((kpi) => {
                        return (
                            <li
                                key={kpi.KPI.id}
                                onClick={() => setSelected(kpi)}
                                className={kpi.KPIRating !== null ? "kpi-list-answered" : undefined}
                                style={selected === kpi ? {"fontWeight": "bold"} : {}}
                            >
                                {`${kpi.KPI.category} (${kpi.KPI.id})`}
                                {kpi.KPIRating !== null && (
                                    <FontAwesomeIcon icon={faCheck} className={"ml-3"}/>
                                )}
                            </li>
                        )
                    })}
                </ul>
            </div>

            <div className={"kpi-view"}>
                <div className={"h-full max-h-[100%] overflow-y-scroll"}>
                    <div>
                        <b>Kategorie: </b> {selected.KPI?.category} <br/>
                        <b>Unterkategorie: </b> {selected.KPI?.sub_category} <br/>
                        <b>Bereich: </b> {selected.KPI?.area} <br/>
                        <b>Beschreibung: </b> {selected.KPI?.description} <br/>
                    </div>
                    <div className={"mt-4"}>
                        <b>Verwandte ARs: </b> <br/>
                        {ars !== null ? (
                            ars.map((ar) => {
                                return (
                                    <div key={`ar_${ar.id}`} className={"ml-5"}>
                                        <b>{ar.code}</b> <br/>
                                        {ar.text} <br/>
                                        {ar.link}
                                    </div>
                                )
                            })) : "Keine"
                        }
                    </div>
                    <div className={"mt-4"}>
                        <b>Verwandte MDRs: </b> <br/>
                        {mdrs !== null ? (
                            mdrs.map((mdr) => {
                                return (
                                    <div key={`mdr_${mdr.id}`} className={"ml-5"}>
                                        <b>{mdr.code}</b> <br/>
                                        {mdr.description}
                                    </div>
                                )
                            })) : "Keine"
                        }
                    </div>
                </div>
                <textarea
                    value={answer !== "" ? answer : undefined}
                    placeholder={selected.KPI.data_type + " " + selected.KPI.unit}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows={10}
                    onBlur={() => {
                        if (answer !== null) {
                            submitAnswer();
                        }
                    }}
                />
            </div>
        </div>
    )
}