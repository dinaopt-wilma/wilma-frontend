"use client";
import React, {useCallback, useEffect, useMemo, useState} from "react";
import {getMatrixValues, getThreshold, updateThreshold} from "@/api/matrix";
import {keycloak} from "@/auth/keycloak";
import ThresholdInput from "@/components/ThresholdInput/ThresholdInput";
import "@/app/matrix/style.css";
import {Help} from "@/components/Help/Help";
import {topic, TopicType} from "@/types/topic";
import {matrixRow, threshold} from "@/types/matrix";
import {getChosenType} from "@/api/topics";
import TextareaAutosize from "react-textarea-autosize";
import Plot from "@/components/Plot";
import MatrixDetailList, {MatrixDetailItem} from "@/components/MatrixDetailList/MatrixDetailList";

interface GroupedTopic {
    topic: topic;
    ratings: rating[];
}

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

const calculateJitteredData = (data: CalculatedTopic[]): JitteredTopic[] => {
    const counts = new Map<string, number>();
    const JITTER_FACTOR = 0.05;

    const jitteredData: JitteredTopic[] = [];

    data.forEach((d) => {
        const x = d.external_impact;
        const y = d.financial_impact;

        const key = `${x.toFixed(2)},${y.toFixed(2)}`;

        const xNum = Number(x.toFixed(2));
        const yNum = Number(y.toFixed(2));

        if (!counts.has(key)) {
            counts.set(key, 1);
            jitteredData.push({
                ...d,
                x_jittered: xNum,
                y_jittered: yNum,
            });
        } else {
            const count = counts.get(key)!;
            counts.set(key, count + 1);

            const offset = (count * JITTER_FACTOR) - (JITTER_FACTOR * (counts.get(key)! - 1) / 2);
            const sign = (count % 2 === 0) ? -1 : 1;

            jitteredData.push({
                ...d,
                x_jittered: xNum + sign * offset,
                y_jittered: yNum + sign * offset,
            });
        }
    });

    return jitteredData;
};


export default function MatrixView() {
    const [rawData, setRawData] = useState<matrixRow[]>([]);
    const [threshold, setThreshold] = useState<threshold>({
        inside_out_threshold: 0,
        outside_in_threshold: 0,
        inside_out_threshold_reason: "",
        outside_in_threshold_reason: "",
        remark: "",
    });
    const [filters, setFilters] = useState<filters>({
        governance: true,
        social: true,
        environment: true,
        essential: true,
        nonEssential: true,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [topicLevel, setTopicLevel] = useState<TopicType>(TopicType.ESRS);
    const [showDetailList, setShowDetailList] = useState(false);

    const rootStyles = useMemo(() => getComputedStyle(document.documentElement), []);
    const colorEnvironment = useMemo(
            () => rootStyles.getPropertyValue("--wilma-green").trim(), [rootStyles]
    );
    const colorSocial = useMemo(
            () => rootStyles.getPropertyValue("--wilma-red").trim(), [rootStyles]
    );
    const colorGovernance = useMemo(
            () => rootStyles.getPropertyValue("--wilma-blue").trim(), [rootStyles]
    );

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const token = keycloak.token ?? "";
                const [matrixValues, thresholdValues, level] = await Promise.all([
                    getMatrixValues(token),
                    getThreshold(token),
                    getChosenType(token)
                ]);

                setRawData(matrixValues);
                setThreshold(thresholdValues);
                setTopicLevel(level.type);
            } catch (err) {
                console.error("Error fetching matrix data:", err);
                setError("Fehler beim Laden der Daten");
            }
        };

        fetchAll().then(() => setLoading(false));
    }, []);

    const groupedByTopic = useMemo<GroupedTopic[]>(() => {
        const topicMap = new Map<number, GroupedTopic>();

        rawData.forEach(row => {
            const topicId = row.topic.id;
            if (!topicId) return;

            if (!topicMap.has(topicId)) {
                topicMap.set(topicId, {
                    topic: row.topic,
                    ratings: []
                });
            }

            topicMap.get(topicId)!.ratings.push({
                ...row.rating,
                ...row.iro,
            } as any);
        });

        return Array.from(topicMap.values());
    }, [rawData]);

    console.log(groupedByTopic);

    const calculateFinancialImpact = useCallback((ratings: any[]) => {
        const financialRatings = ratings.filter(r =>
                r.type === 'Chance' || r.type === 'Risiko'
        );

        if (financialRatings.length === 0) return 0;

        const impacts = financialRatings.map(rating =>
                ((rating.financial_impact ?? 0) * (rating.financial_probability ?? 0)) / 100
        );

        return Math.max(...impacts);
    }, []);

    const calculateExternalImpact = useCallback((ratings: any[]) => {
        const impactRatings = ratings.filter(r => r.type === 'Auswirkung');

        if (impactRatings.length === 0) return 0;

        const impacts = impactRatings.map(rating => {
            const probability = rating.is_reality ? 1.0 : (rating.impact_probability ?? 100) / 100.0;

            const severity = rating.impact_severity !== undefined && rating.impact_severity !== null
                    ? ((rating.impact_extent ?? 0) + (rating.impact_scope ?? 0) + (rating.impact_severity ?? 0)) / 3
                    : ((rating.impact_extent ?? 0) + (rating.impact_scope ?? 0)) / 2;

            return probability * severity;
        });

        return impacts.reduce((sum, val) => sum + val, 0) / impacts.length;
    }, []);

    const calculatedData = useMemo<CalculatedTopic[]>(() => {
        return groupedByTopic
                .map(({topic, ratings}) => ({
                    name: topic.name,
                    code: topic.code,
                    financial_impact: calculateFinancialImpact(ratings),
                    external_impact: calculateExternalImpact(ratings),
                }));
    }, [groupedByTopic, calculateFinancialImpact, calculateExternalImpact]);

    const calculatedDataWithJitter = useMemo<JitteredTopic[]>(() => {
        return calculateJitteredData(calculatedData);
    }, [calculatedData]);

    const classifyStatus = useCallback(
            (x: number, y: number) => {
                if (topicLevel !== TopicType.ESRS) return "wesentlich";
                return y >= threshold.inside_out_threshold || x >= threshold.outside_in_threshold
                        ? "wesentlich"
                        : "unwesentlich"
            },
            [threshold.inside_out_threshold, threshold.outside_in_threshold]
    );

    const createTrace = useCallback(
            (data: JitteredTopic[], color: string, name: string) => {
                const filteredData = data.filter((d) => {
                    const status = classifyStatus(d.external_impact, d.financial_impact);
                    return filters[status === "wesentlich" ? "essential" : "nonEssential"];
                });

                const originalX = filteredData.map((d) => d.external_impact.toFixed(2));
                const originalY = filteredData.map((d) => d.financial_impact.toFixed(2));
                const textLabels = filteredData.map((d) => `(${d.code}) ${d.name}`);

                return {
                    x: filteredData.map((d) => d.x_jittered),
                    y: filteredData.map((d) => d.y_jittered),
                    marker: {
                        color,
                        size: 18,
                        symbol: "circle",
                        cliponaxis: false,
                        line: {
                            width: 1.5,
                            color: "black",
                        },
                    },
                    type: "scatter",
                    mode: "markers",
                    text: textLabels,
                    textposition: "top center",
                    name,
                    customdata: originalX.map((ox, i) => [ox, originalY[i]]),
                    hovertemplate:
                            "<b>%{text}</b><br>Inside-Out: %{customdata[0]}<br>Outside-In: %{customdata[1]}<extra></extra>",
                };
            }, [filters, classifyStatus]
    );

    const handleFilterChange = useCallback(
            (filter: keyof filters) => {
                setFilters((prev) => ({...prev, [filter]: !prev[filter]}));
            }, []
    );

    const handleThresholdChange = useCallback(
            <T extends HTMLInputElement | HTMLTextAreaElement>(field: keyof threshold) =>
                    async (e: React.ChangeEvent<T>) => {
                        let value: string | number = e.target.value;
                        if (field === "inside_out_threshold" || field === "outside_in_threshold") {
                            value = Number(value);
                        }

                        const newThreshold = {...threshold, [field]: value};
                        setThreshold(newThreshold);

                        try {
                            await updateThreshold(newThreshold, keycloak.token ?? "");
                        } catch (error) {
                            console.error("Error updating threshold:", error);
                        }
                    }, [threshold]
    );

    const traces = useMemo(() => {
        if (!Array.isArray(calculatedDataWithJitter)) return [];
        const governance = filters.governance ? calculatedDataWithJitter.filter((d) => d.code.startsWith("G")) : [];
        const social = filters.social ? calculatedDataWithJitter.filter((d) => d.code.startsWith("S")) : [];
        const environment = filters.environment ? calculatedDataWithJitter.filter((d) => d.code.startsWith("E")) : [];

        return [
            createTrace(governance, colorGovernance, "Governance"),
            createTrace(social, colorSocial, "Social"),
            createTrace(environment, colorEnvironment, "Environment"),
        ];
    }, [calculatedDataWithJitter, filters, createTrace, colorGovernance, colorSocial, colorEnvironment]);

    const layout = useMemo(
            () => ({
                autosize: true,
                title: "Wesentlichkeitsmatrix",
                titlefont: {size: 24},
                xaxis: {
                    range: [-0.3, 5.3],
                    title: {text: "Inside-Out<br>(Auswirkungswesentlichkeit)", font: {size: 18}},
                    showgrid: true,
                    zeroline: true,
                    fixedrange: true,
                    dtick: 0.5,
                },
                yaxis: {
                    range: [-0.3, 5.3],
                    title: {text: "Outside-In<br>(Finanzielle Wesentlichkeit)", font: {size: 18},},
                    showgrid: true,
                    zeroline: true,
                    fixedrange: true,
                    dtick: 0.5,
                },
                shapes: [
                    topicLevel === TopicType.ESRS && {
                        type: "line",
                        x0: threshold.inside_out_threshold,
                        x1: threshold.inside_out_threshold,
                        y0: 0,
                        y1: threshold.outside_in_threshold,
                        line: {color: "gray", dash: "dot", width: 2},
                    },
                    topicLevel === TopicType.ESRS && {
                        type: "line",
                        y0: threshold.outside_in_threshold,
                        y1: threshold.outside_in_threshold,
                        x0: 0,
                        x1: threshold.inside_out_threshold,
                        line: {color: "gray", dash: "dot", width: 2},
                    },
                ],
                margin: {l: 140, r: 50, t: 50, b: 70},
                showlegend: false,
            }), [threshold, topicLevel]
    );

    const config = useMemo(
            () => ({
                displayModeBar: false,
                scrollZoom: false,
                displaylogo: false,
                draggable: false,
                editable: false,
                staticPlot: false,
                responsive: true,
            }), []
    );

    const detailListData = useMemo<MatrixDetailItem[]>(() => {
        return groupedByTopic.map(({topic, ratings}) => {
            const financialImpact = calculateFinancialImpact(ratings);
            const externalImpact = calculateExternalImpact(ratings);
            const isMaterial = classifyStatus(financialImpact, externalImpact) === "wesentlich";

            return {
                id: topic.id!,
                esrs_code: topic.code,
                topic_name: topic.name,
                outside_in: financialImpact,
                inside_out: externalImpact,
                is_material: isMaterial,
                remarks: "",
                iros: ratings.map((r: any) => ({
                    iro_name: r.text || 'Unnamed IRO',
                    iro_type: r.type,
                    rating: {
                        id: r.id,
                        financial_impact: r.financial_impact,
                        financial_probability: r.financial_probability,
                        impact_extent: r.impact_extent,
                        impact_scope: r.impact_scope,
                        impact_severity: r.impact_severity,
                        impact_probability: r.impact_probability,
                        impact_immutability: r.impact_immutability,
                        is_reality: r.is_reality
                    }
                }))
            };
        });
    }, [groupedByTopic, calculateFinancialImpact, calculateExternalImpact, classifyStatus]);

    if (loading) return <div className="matrix-page">Lade Daten...</div>;
    if (error) return <div className="matrix-page">{error}</div>;

    return (
            <div className="matrix-page">
                <div className="matrix-plot-wrapper">
                    <div className="plot">
                        {/* @ts-ignore */}
                        <Plot
                                // @ts-ignore
                                data={traces}
                                // @ts-ignore
                                layout={layout}
                                config={config}
                                useResizeHandler={true}
                                style={{width: '100%', height: '100%'}}
                        />
                    </div>
                    <div className="sidebar">
                        {
                            topicLevel === TopicType.ESRS ? (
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
                            ) : <>
                                <h3>Bemerkungen:</h3>
                                <TextareaAutosize
                                        style={{width: '100%', padding: "5px"}}
                                        value={threshold.remark}
                                        onChange={handleThresholdChange("remark")}
                                        minRows={3}
                                        placeholder={"Hier können Sie optional Bemerkungen hinterlassen"}
                                />
                            </>
                        }

                        <button
                                onClick={() => setShowDetailList(true)}
                                style={{width: '100%'}}
                        >
                            Detailliste
                        </button>

                        <div className="section">
                            <h3>Kategorie:</h3>
                            <div className="categories">
                                {[
                                    {
                                        label: <><b>E</b>nvironment (<b>E</b>)</>,
                                        color: colorEnvironment,
                                        key: "environment" as keyof filters,
                                    },
                                    {
                                        label: <><b>S</b>ocial (<b>S</b>)</>,
                                        color: colorSocial,
                                        key: "social" as keyof filters,
                                    },
                                    {
                                        label: <><b>G</b>overnance (<b>G</b>)</>,
                                        color: colorGovernance,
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

                        <p className="note">
                            <strong>Hinweis:</strong> Es ist empfehlenswert, die Ergebnisse der doppelten
                            Wesentlichkeitsanalyse zu überprüfen und zu validieren.
                        </p>
                    </div>
                </div>

                {showDetailList && (
                        <MatrixDetailList
                                data={detailListData}
                                onClose={() => setShowDetailList(false)}
                        />
                )}
            </div>
    );
}