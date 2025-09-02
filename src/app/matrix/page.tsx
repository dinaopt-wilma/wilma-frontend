"use client";
import React, {useEffect, useState} from "react";
import {getMatrixValues, getThreshold, setThreshold as updateThresholdApi} from "@/api/matrix";
import Matrix from "@/components/Matrix/Matrix";
import NavButtons from "@/components/NavButtons/NavButtons";
import {keycloak} from "@/auth/keycloak";
import "@/app/matrix/matrix.css"

export default function MatrixView() {
    const [data, setData] = useState<matrix[]>([]);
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

    const fetchData = async () => {
        try {
            const result = await getMatrixValues(keycloak.token ?? '');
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

    const fetchThreshold = async () => {
        try {
            const thresholdId = 0;
            const result = await getThreshold(thresholdId, keycloak.token ?? '');
            setThreshold(result);
        } catch (error) {
            console.error("Error fetching threshold data:", error);
        }
    };

    useEffect(() => {
        fetchData();
        fetchThreshold();
    }, []);

    const updateThresholdInBackend = async (newThreshold: treshold) => {
        try {
            const thresholdId = 0;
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
                size: 18,
                symbol: "circle",
                cliponaxis: false,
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
            titlefont: {size: 24},
            xaxis: {
                range: [-0.1, 6],
                title: {text: "Inside-Out", font: {size: 18}},
                showgrid: true,
                zeroline: true,
                fixedrange: true,
                dtick: 0.5,
            },
            yaxis: {
                range: [-0.1, 6],
                title: {text: "Outside-In", font: {size: 18}},
                showgrid: true,
                zeroline: true,
                fixedrange: true,
                dtick: 0.5,
            },
            shapes: [
                {
                    type: "line",
                    x0: threshold.inside_out_threshold,
                    x1: threshold.inside_out_threshold,
                    y0: 0,
                    y1: threshold.outside_in_threshold,
                    line: {color: "gray", dash: "dot", width: 2},
                },
                {
                    type: "line",
                    y0: threshold.outside_in_threshold,
                    y1: threshold.outside_in_threshold,
                    x0: 0,
                    x1: threshold.inside_out_threshold,
                    line: {color: "gray", dash: "dot", width: 2},
                },
            ],
            margin: {l: 50, r: 50, t: 80, b: 50},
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
                    <Matrix data={traces} layout={layout} config={config}/>
                </div>
        );
    };

    const handleFilterChange = (filter: keyof filters) => {
        setFilters((prev) => ({...prev, [filter]: !prev[filter]}));
    };

    return (

            <div className="matrix-page">
                <div className="plot">{renderPlot()}</div>

                <div className="sidebar">

                    <h3>Schwellenwert festlegen (Bewertungen 1-5):</h3>

                    <div className={"section"}>
                        <h4>Outside-In (Finanzielle Wesentlichkeit):</h4>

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
                                step={"0.5"}
                                className="slider"
                        />

                        <div className="threshold">{threshold.inside_out_threshold}</div>

                        <h4>Begründung:</h4>

                        <textarea
                                id="x-threshold-reason"
                                value={threshold.inside_out_threshold_reason}
                                placeholder={"Begründung für den Schwellenwert"}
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
                                className="threshold-reason"
                        />
                    </div>

                    <div className={"section"}>
                        <h4>Inside-Out (Auswirkungswesentlichkeit):</h4>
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
                                step={"0.5"}
                                className="slider"
                        />
                        <div className="threshold">{threshold.outside_in_threshold}</div>

                        <h4>Begründung:</h4>

                        <textarea
                                id="y-threshold-reason"
                                value={threshold.outside_in_threshold_reason}
                                placeholder={"Begründung für den Schwellenwert"}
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
                                className="threshold-reason"
                        />

                    </div>

                    <div className="section">
                        <h3>Kategorie:</h3>
                        <div className="categories">
                            {[
                                {
                                    label: "Environment (E)",
                                    color: colorEnviroment,
                                    key: "environment" as keyof filters
                                },
                                {
                                    label: "Social (S)",
                                    color: colorSocial,
                                    key: "social" as keyof filters
                                },
                                {
                                    label: "Governance (G)",
                                    color: colorGovernance,
                                    key: "governance" as keyof filters
                                },
                            ].map(({label, color, key}) => (
                                    <div key={key} className="categories-container">
                                        <input
                                                type="checkbox"
                                                checked={filters[key]}
                                                onChange={() => handleFilterChange(key)}
                                        />
                                        <div className="color-box" style={{backgroundColor: color}}></div>
                                        <span>{label}</span>
                                    </div>
                            ))}
                        </div>
                    </div>
                    <p className="note">
                        <strong>Hinweis:</strong> Es ist empfehlenswert, die Ergebnisse der doppelten Wesentlichkeitsanalyse zu überprüfen und zu validieren.
                    </p>

                    <div>
                        <NavButtons currProg={1} totalProg={1} prevUrl={"/rating"} nextUrl={"/summary"}/>
                    </div>
                </div>
            </div>

    );
}
