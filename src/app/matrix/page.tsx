"use client";
import React, { useEffect, useState } from "react";
import { Header } from "@/components/Header/Header";
// Importiere die API-Methoden (setThreshold wird hier als updateThresholdApi genutzt)
import { getMatrixValues, getThreshold, setThreshold as updateThresholdApi } from "../../api/matrix";
import Matrix from "../../components/Matrix/Matrix";
import NavButtons from "@/components/NavButtons/NavButtons";
import {keycloak} from "@/auth/keycloak";

export default function MatrixView() {
    const [data, setData] = useState<matrix[]>([]);
    const [category, setCategory] = useState("topic");
    const [threshold, setThreshold] = useState<treshold>({
        inside_out_threshold: 0,
        outside_in_threshold: 0,
        inside_out_threshold_reason: "",
        outside_in_threshold_reason: "",
    });

    const [filters, setFilters] = useState<filters>({
        governance: true,
        social: true,
        environment: true,
        essential: true,
        nonEssential: true,
    });

    const rootStyles = getComputedStyle(document.documentElement);
    const colorEnviroment = rootStyles.getPropertyValue("--enviroment").trim();
    const colorSocial = rootStyles.getPropertyValue("--social").trim();
    const colorGovernance = rootStyles.getPropertyValue("--governance").trim();

    // Abrufen der Matrix-Daten
    const fetchData = async () => {
        try {
            const result = await getMatrixValues(category, keycloak.token ?? '');
            if (Array.isArray(result)) {
                setData(result);
            } else {
                console.error("Unexpected data format:", result);
                setData([]);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            setData([]);
        }
    };

    // Abrufen des Thresholds basierend auf der Kategorie (topic = id 0, subtopic = id 1)
    const fetchThreshold = async () => {
        try {
            const thresholdId = category === "topic" ? 0 : 1;
            const result = await getThreshold(thresholdId, keycloak.token ?? '');
            setThreshold(result);
        } catch (error) {
            console.error("Error fetching threshold data:", error);
        }
    };

    useEffect(() => {
        fetchData();
        fetchThreshold();
    }, [category]);

    // Diese Funktion aktualisiert den Threshold im Backend
    const updateThresholdInBackend = async (newThreshold: treshold) => {
        try {
            const thresholdId = category === "topic" ? 0 : 1;
            const updatedThreshold = await updateThresholdApi(thresholdId, newThreshold, keycloak.token ?? '');
            setThreshold(updatedThreshold);
        } catch (error) {
            console.error("Error updating threshold in backend:", error);
        }
    };

    const classifyStatus = (x: number, y: number) => {
        return y >= threshold.inside_out_threshold || x >= threshold.outside_in_threshold
                ? "wesentlich"
                : "unwesentlich";
    };

    const createTrace = (data: any[], color: string, name: string) => {
        const filteredData = data.filter((d) => {
            const status = classifyStatus(d.external_impact, d.financial_impact);
            return filters[status === "wesentlich" ? "essential" : "nonEssential"];
        });

        return {
            x: filteredData.map((d) => d.external_impact.toFixed(2)),
            y: filteredData.map((d) => d.financial_impact.toFixed(2)),
            marker: {
                color,
                size: 10,
                symbol: "circle",
                cliponaxis : false,
            },
            type: "scatter",
            mode: "markers",
            text: filteredData.map((d) => d.name),
            textposition: "top center",
            name,
            hovertemplate: `<b>%{text}</b><br>Inside-Out: %{x}<br>Outside-In: %{y}<extra></extra>`,
        };
    };

    const renderPlot = () => {
        if (!Array.isArray(data)) {
            console.error("Data is not in the expected format", data);
            return null;
        }

        const governance = filters.governance ? data.filter((d) => d.code.startsWith("G")) : [];
        const social = filters.social ? data.filter((d) => d.code.startsWith("S")) : [];
        const environment = filters.environment ? data.filter((d) => d.code.startsWith("E")) : [];

        const traces = [
            createTrace(governance, colorGovernance, "Governance"),
            createTrace(social, colorSocial, "Social"),
            createTrace(environment, colorEnviroment, "Environment"),
        ];

        const layout = {
            autosize: true,
            width: 900,
            height: 600,
            title: "Wesentlichkeitsmatrix",
            titlefont: { size: 24 },
            xaxis: {
                range: [-0.1, 6],
                title: { text: "Inside-Out", font: { size: 18 } },
                showgrid: true,
                zeroline: true,
                fixedrange: true, // Verhindert Zoom und Pan auf der x-Achse
            },
            yaxis: {
                range: [-0.1, 6],
                title: { text: "Outside-In", font: { size: 18 } },
                showgrid: true,
                zeroline: true,
                fixedrange: true, // Verhindert Zoom und Pan auf der y-Achse
            },
            shapes: [
                {
                    type: "line",
                    x0: threshold.inside_out_threshold,
                    x1: threshold.inside_out_threshold,
                    y0: 0,
                    y1: threshold.outside_in_threshold,
                    line: { color: "gray", dash: "dot", width: 2 },
                },
                {
                    type: "line",
                    y0: threshold.outside_in_threshold,
                    y1: threshold.outside_in_threshold,
                    x0: 0,
                    x1: threshold.inside_out_threshold,
                    line: { color: "gray", dash: "dot", width: 2 },
                },
            ],
            margin: { l: 50, r: 50, t: 80, b: 50 },
            showlegend: false,
        };

        const config = {
            displayModeBar: false,
            scrollZoom: false,
            displaylogo: false,
            draggable: false,
            editable: false,
            staticPlot: false,
        };

        return (
                <div className="flex justify-center items-center">
                    <Matrix data={traces} layout={layout} config={config} />
                </div>
        );
    };

    const handleFilterChange = (filter: keyof filters) => {
        setFilters((prev) => ({ ...prev, [filter]: !prev[filter] }));
    };

    const calculateStatus = (x: number, y: number) => {
        return y > threshold.inside_out_threshold || x > threshold.outside_in_threshold
                ? "wesentlich"
                : "unwesentlich";
    };

    return (
            <>
                <div className="flex justify-between p-5">
                    <div className="flex-1">{renderPlot()}</div>

                    <div className="w-1/4 p-5 bg-gray-50 rounded-lg shadow-md">
                        {/*Auswahl für Topic und Subtopic*/}
                        {/*
                        <div className="mb-4">
                            <label htmlFor="category" className="block text-lg font-semibold">
                                Darstellung auswählen:
                            </label>


                            <select
                                    id="category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full p-2 mt-2 border border-gray-300 rounded-md"
                            >
                                <option value="topic">Themen</option>
                                <option value="subtopic">Unterthemen</option>
                            </select>

                        </div>
                        */}
                        <div className="mb-4">
                            <label htmlFor="category" className="block text-lg font-semibold">
                                Schwellenwert festlegen:
                            </label>
                        </div>
                        {/* Outside-In Slider und Reason */}
                        <div className="mb-4">
                            <label htmlFor="x-threshold" className="block text-lg font-semibold">
                                Outside-In:
                            </label>
                            <input
                                    type="range"
                                    id="x-threshold"
                                    value={threshold.inside_out_threshold}
                                    onChange={(e) => {
                                        const newValue = Number(e.target.value);
                                        const newThreshold = {...threshold, inside_out_threshold: newValue};
                                        setThreshold(newThreshold);
                                        updateThresholdInBackend(newThreshold);
                                    }}
                                    min="1"
                                    max="5"
                                    className="w-full mt-2"
                            />
                            <div className="text-center text-sm mt-2">{threshold.inside_out_threshold}</div>
                            <div className="mt-2">
                                <label htmlFor="x-threshold-reason" className="block text-sm font-semibold">
                                    Begründung:
                                </label>
                                <textarea
                                        id="x-threshold-reason"
                                        value={threshold.inside_out_threshold_reason}
                                        onChange={(e) => {
                                            const newReason = e.target.value;
                                            const newThreshold = {
                                                ...threshold,
                                                inside_out_threshold_reason: newReason
                                            };
                                            setThreshold(newThreshold);
                                            updateThresholdInBackend(newThreshold);
                                        }}
                                        rows={3}
                                        className="w-full p-2 border border-gray-300 rounded-md mt-1 resize-none"
                                />
                            </div>
                        </div>

                        {/* Inside-Out Slider und Reason */}
                        <div className="mb-4">
                            <label htmlFor="y-threshold" className="block text-lg font-semibold">
                                Inside-Out:
                            </label>
                            <input
                                    type="range"
                                    id="y-threshold"
                                    value={threshold.outside_in_threshold}
                                    onChange={(e) => {
                                        const newValue = Number(e.target.value);
                                        const newThreshold = {...threshold, outside_in_threshold: newValue};
                                        setThreshold(newThreshold);
                                        updateThresholdInBackend(newThreshold);
                                    }}
                                    min="1"
                                    max="5"
                                    className="w-full mt-2"
                            />
                            <div className="text-center text-sm mt-2">{threshold.outside_in_threshold}</div>
                            <div className="mt-2">
                                <label htmlFor="y-threshold-reason" className="block text-sm font-semibold">
                                    Begrüdung:
                                </label>
                                <textarea
                                        id="y-threshold-reason"
                                        value={threshold.outside_in_threshold_reason}
                                        onChange={(e) => {
                                            const newReason = e.target.value;
                                            const newThreshold = {
                                                ...threshold,
                                                outside_in_threshold_reason: newReason
                                            };
                                            setThreshold(newThreshold);
                                            updateThresholdInBackend(newThreshold);
                                        }}
                                        rows={3}
                                        className="w-full p-2 border border-gray-300 rounded-md mt-1 resize-none"
                                />
                            </div>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-lg font-semibold">Kategorie:</h3>
                            <div className="flex flex-col space-y-2 mt-2">
                                {[
                                    {
                                        label: "Environment",
                                        color: colorEnviroment,
                                        key: "environment" as keyof filters
                                    },
                                    {label: "Social", color: colorSocial, key: "social" as keyof filters},
                                    {
                                        label: "Governance",
                                        color: colorGovernance,
                                        key: "governance" as keyof filters
                                    },
                                ].map(({label, color, key}) => (
                                        <div key={key} className="flex items-center">
                                            <input
                                                    type="checkbox"
                                                    checked={filters[key]}
                                                    onChange={() => handleFilterChange(key)}
                                                    className="mr-2"
                                            />
                                            <div className="w-4 h-4 mr-2" style={{backgroundColor: color}}></div>
                                            <span>{label}</span>
                                        </div>
                                ))}
                            </div>
                        </div>

                        <div className={"mt-5"}>
                            <NavButtons currProg={1} totalProg={1} prevUrl={"/rating"} nextUrl={"/kpis"}/>
                        </div>
                    </div>
                </div>
                {/* Optional: Tabelle zur Darstellung der Aspektliste */}
                {/* <div className="m-5">{renderAspectList()}</div> */}
            </>
    );
}
