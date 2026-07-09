"use client";
import React, {useCallback, useEffect, useMemo, useState} from "react";
import {getMatrixValues, getThreshold, updateThreshold} from "@/api/matrix";
import {keycloak} from "@/auth/keycloak";
import ThresholdInput from "@/components/ThresholdInput/ThresholdInput";
import "@/app/matrix/styles.css";
import {Help} from "@/components/Help/Help";
import {TopicType} from "@/types/topic";
import {matrixRow, threshold} from "@/types/matrix";
import TextareaAutosize from "react-textarea-autosize";
import Plot from "@/components/Plot";
import MatrixDetailList from "@/components/MatrixDetailList/MatrixDetailList";
import {calculateJitteredData} from "@/util/jitter";
import {TopicItem} from "@/types/topic_details";
import {calculateExternalImpact, calculateFinancialImpact} from "@/util/impacts";
import {groupByTopic, GroupedTopic} from "@/util/group";
import {classifyStatus, prepareTopicItems} from "@/util/materiality";
import {getEmptyThreshold} from "@/util/threshold";
import {useTopicContext} from "@/providers/TopicContextProvider";
import {useColors} from "@/providers/ColorProvider";

interface CalculatedTopic {
    name: string;
    code: string;
    financial_impact: number;
    external_impact: number;
}

interface JitteredTopic extends CalculatedTopic {
    x_jittered: number;
    y_jittered: number;
}

interface filters {
    governance: boolean;
    social: boolean;
    environment: boolean;
    essential: boolean;
    nonEssential: boolean;
}

export default function MatrixView() {
    const [rawData, setRawData] = useState<matrixRow[]>([]);
    const [threshold, setThreshold] = useState<threshold>(getEmptyThreshold);
    const [filters, setFilters] = useState<filters>({
        governance: true,
        social: true,
        environment: true,
        essential: true,
        nonEssential: true,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const {topicLevel} = useTopicContext();
    const isEsrs = (topicLevel as unknown) === TopicType.ESRS;
    const [showDetailList, setShowDetailList] = useState(false);
    const {red, green, blue} = useColors();

    useEffect(() => {
        if (!topicLevel) return;

        const fetchAll = async () => {
            setLoading(true);
            try {
                const token = keycloak.token ?? "";
                const [matrixValues, thresholdValues] = await Promise.all([
                    getMatrixValues(token),
                    getThreshold(token)
                ]);

                setRawData(matrixValues);
                setThreshold(thresholdValues);
            } catch (err) {
                console.error("Error fetching matrix data:", err);
                setError("Fehler beim Laden der Daten");
            } finally {
                setLoading(false);
            }
        };

        fetchAll();
    }, [topicLevel]);

    const groupedByTopic = useMemo<GroupedTopic[]>(() => {
        return groupByTopic(rawData, false);
    }, [rawData]);

    const calculatedData = useMemo<CalculatedTopic[]>(() => {
        return groupedByTopic
                .map(({topic, type, ratings}) => ({
                    name: topic.name,
                    code: topic.code,
                    type: type,
                    financial_impact: calculateFinancialImpact(ratings),
                    external_impact: calculateExternalImpact(ratings),
                }));
    }, [groupedByTopic, calculateFinancialImpact, calculateExternalImpact]);

    const calculatedDataWithJitter = useMemo<JitteredTopic[]>(() => {
        return calculateJitteredData(calculatedData, 'external_impact', 'financial_impact');
    }, [calculatedData]);

    const createTrace = useCallback(
            (data: JitteredTopic[], color: string, name: string) => {
                const filteredData = data.filter((d) => {
                    const status = classifyStatus(d.financial_impact, d.external_impact, topicLevel!, threshold!);
                    return filters[status === "wesentlich" ? "essential" : "nonEssential"];
                });

                const originalX = filteredData.map((d) => d.external_impact.toFixed(2));
                const originalY = filteredData.map((d) => d.financial_impact.toFixed(2));
                const hoverLabels = filteredData.map((d) => `(${d.code}) ${d.name}`);
                return {
                    x: filteredData.map((d) => d.x_jittered),
                    y: filteredData.map((d) => d.y_jittered),
                    marker: {color},
                    type: "scatter",
                    mode: "markers+text",
                    text: filteredData.map((d) => d.code),
                    textposition: "top center",
                    textfont: {size: 12},
                    name,
                    customdata: originalX.map((ox, i) => [ox, originalY[i], hoverLabels[i]]),
                    hovertemplate:
                            "<b>%{customdata[2]}</b><br>Inside-Out: %{customdata[0]}<br>Outside-In: %{customdata[1]}<extra></extra>",
                };
            }, [filters, topicLevel, threshold]
    );

    const handleFilterChange = useCallback(
            (filter: keyof filters) => {
                setFilters((prev) => ({...prev, [filter]: !prev[filter]}));
            }, []
    );

    const handleThresholdChange = useCallback(
            <T extends HTMLInputElement | HTMLTextAreaElement>(field: keyof threshold) =>
                    async (e: React.ChangeEvent<T>) => {
                        let value: string | number | boolean = e.target.value;

                        if (e.target.type === "checkbox") {
                            value = (e.target as HTMLInputElement).checked;
                        } else if (field === "inside_out_threshold" || field === "outside_in_threshold") {
                            value = Number(value);
                        }

                        const newThreshold = {...threshold, [field]: value};
                        setThreshold(newThreshold);
                        updateThreshold(newThreshold, keycloak.token ?? "").catch((err) => console.error(err));
                    }, [threshold]
    );

    const traces = useMemo(() => {
        if (!Array.isArray(calculatedDataWithJitter)) return [];
        const governance = filters.governance ? calculatedDataWithJitter.filter((d) => d.code.startsWith("G")) : [];
        const social = filters.social ? calculatedDataWithJitter.filter((d) => d.code.startsWith("S")) : [];
        const environment = filters.environment ? calculatedDataWithJitter.filter((d) => d.code.startsWith("E")) : [];

        return [
            createTrace(governance, red, "Governance"),
            createTrace(social, blue, "Social"),
            createTrace(environment, green, "Environment"),
        ];
    }, [calculatedDataWithJitter, filters, createTrace, red, blue, green]);

    const layout = useMemo(() => {
        const isThresholdActive = isEsrs || (!isEsrs && threshold.is_enabled);

        return {
            title: "Wesentlichkeitsmatrix",
            titlefont: {size: 24},
            xaxis: {
                range: [-0.3, 5.3],
                title: {text: "Inside-Out<br>(Auswirkungswesentlichkeit)", font: {size: 18}},
                dtick: 0.5,
            },
            yaxis: {
                range: [-0.3, 5.3],
                title: {text: "Outside-In<br>(Finanzielle Wesentlichkeit)", font: {size: 18},},
                dtick: 0.5,
            },
            shapes: [
                isThresholdActive && {
                    type: "line",
                    x0: threshold.inside_out_threshold,
                    x1: threshold.inside_out_threshold,
                    y0: 0,
                    y1: threshold.outside_in_threshold,
                    line: {color: "gray", dash: "dot", width: 2},
                },
                isThresholdActive && {
                    type: "line",
                    y0: threshold.outside_in_threshold,
                    y1: threshold.outside_in_threshold,
                    x0: 0,
                    x1: threshold.inside_out_threshold,
                    line: {color: "gray", dash: "dot", width: 2},
                },
            ].filter(Boolean), // Filtert 'false' Werte heraus
            margin: {l: 140, r: 50, t: 50, b: 70},
            showlegend: false,
        };
    }, [threshold, topicLevel]);

    const detailListData = useMemo<TopicItem[]>(() => {
        const groupedBySubs = groupByTopic(rawData, true);
        return prepareTopicItems(groupedBySubs, topicLevel!, threshold!, true);
    }, [rawData, topicLevel, threshold]);

    if (loading) return <div className="matrix-page">Lade Daten...</div>;
    if (error) return <div className="matrix-page">{error}</div>;

    return (
            <div className="matrix-page">
                <div className="matrix-plot-wrapper">
                    <div className="plot">
                        <Plot
                                // @ts-ignore
                                data={traces}
                                // @ts-ignore
                                layout={layout}
                                config={{
                                    displayModeBar: true,
                                    modeBarButtons: [["toImage"]],
                                    toImageButtonOptions: {
                                        format: "png",
                                        filename: "wesentlichkeitsmatrix",
                                    },
                                }}
                        />
                    </div>
                    <div className="sidebar">
                        {isEsrs ? (
                                <>
                                    <h3>Schwellenwert festlegen
                                        (1–5):
                                        <Help
                                                message={
                                                    <div>
                                                        1 - sehr gering, <br/>
                                                        2 - gering, <br/>
                                                        3 - mittel, <br/>
                                                        4 - hoch, <br/>
                                                        5 - sehr hoch
                                                    </div>
                                                }/>
                                    </h3>

                                    <ThresholdInput
                                            label="Inside-Out (Auswirkungswesentlichkeit)"
                                            value={threshold.inside_out_threshold}
                                            reason={threshold.inside_out_threshold_reason}
                                            onValueChange={handleThresholdChange("inside_out_threshold")}
                                            onReasonChange={handleThresholdChange("inside_out_threshold_reason")}
                                    />
                                    <ThresholdInput
                                            label="Outside-In (Finanzielle Wesentlichkeit)"
                                            value={threshold.outside_in_threshold}
                                            reason={threshold.outside_in_threshold_reason}
                                            onValueChange={handleThresholdChange("outside_in_threshold")}
                                            onReasonChange={handleThresholdChange("outside_in_threshold_reason")}
                                    />
                                </>
                        ) : (
                                <>
                                    <div style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        marginBottom: "15px"
                                    }}>
                                        <input
                                                type="checkbox"
                                                id="vsme-threshold-toggle"
                                                checked={!!threshold.is_enabled}
                                                onChange={handleThresholdChange("is_enabled")}
                                                style={{width: "16px", height: "16px", cursor: "pointer"}}
                                        />
                                        <label htmlFor="vsme-threshold-toggle"
                                               style={{cursor: "pointer", fontWeight: "bold", margin: 0}}>
                                            Schwellenwert für VS anwenden
                                        </label>
                                        <Help message="Im VS ist ein Schwellenwert nicht zwingend vorgegeben. Hier können Sie ihn optional aktivieren."/>
                                    </div>

                                    {threshold.is_enabled ? (
                                            <>
                                                <h3>Schwellenwert festlegen
                                                    (1–5):
                                                    <Help
                                                            message={
                                                                <div>
                                                                    1 - sehr gering, <br/>
                                                                    2 - gering, <br/>
                                                                    3 - mittel, <br/>
                                                                    4 - hoch, <br/>
                                                                    5 - sehr hoch
                                                                </div>
                                                            }/>
                                                </h3>

                                                <ThresholdInput
                                                        label="Inside-Out (Auswirkungswesentlichkeit)"
                                                        value={threshold.inside_out_threshold}
                                                        reason={threshold.inside_out_threshold_reason}
                                                        onValueChange={handleThresholdChange("inside_out_threshold")}
                                                        onReasonChange={handleThresholdChange("inside_out_threshold_reason")}
                                                />
                                                <ThresholdInput
                                                        label="Outside-In (Finanzielle Wesentlichkeit)"
                                                        value={threshold.outside_in_threshold}
                                                        reason={threshold.outside_in_threshold_reason}
                                                        onValueChange={handleThresholdChange("outside_in_threshold")}
                                                        onReasonChange={handleThresholdChange("outside_in_threshold_reason")}
                                                />
                                            </>
                                    ) : (
                                            <>
                                                <h3>Bemerkungen:</h3>
                                                <TextareaAutosize
                                                        style={{width: '100%', padding: "5px", marginBottom: "15px"}}
                                                        value={threshold.remark ?? ""}
                                                        onChange={handleThresholdChange("remark")}
                                                        minRows={3}
                                                        placeholder={"Hier können Sie optional Bemerkungen hinterlassen"}
                                                />
                                            </>
                                    )}
                                </>
                        )}

                        <div className="section">
                            <h3>Kategorie:</h3>
                            <div className="categories">
                                {[
                                    {
                                        label: <><b>E</b>nvironment (<b>E</b>)</>,
                                        color: green,
                                        key: "environment" as keyof filters,
                                    },
                                    {
                                        label: <><b>S</b>ocial (<b>S</b>)</>,
                                        color: blue,
                                        key: "social" as keyof filters,
                                    },
                                    {
                                        label: <><b>G</b>overnance (<b>G</b>)</>,
                                        color: red,
                                        key: "governance" as keyof filters,
                                    },
                                ].map(({label, color, key}) => (
                                        <div key={key} className="categories-container">
                                            <input
                                                    type="checkbox"
                                                    checked={filters[key]}
                                                    onChange={() => handleFilterChange(key)}
                                            />
                                            <div
                                                    className="color-box"
                                                    style={{backgroundColor: color}}
                                            />
                                            <span>{label}</span>
                                        </div>
                                ))}
                            </div>
                        </div>

                        <button onClick={() => setShowDetailList(true)} className="detail-button">
                            Detailliste
                        </button>

                        <p className="note">
                            <strong>Hinweis:</strong> Es ist empfehlenswert, die Ergebnisse der doppelten
                            Wesentlichkeitsanalyse zu überprüfen und zu validieren.
                        </p>
                    </div>
                </div>

                {showDetailList && (
                        <MatrixDetailList
                                data={detailListData}
                                level={topicLevel!}
                                onClose={() => setShowDetailList(false)}
                        />
                )}
            </div>
    );
}