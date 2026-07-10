'use client'
import {useEffect, useMemo, useState} from "react";
import {getRiskDetails} from "@/api/sustainability/riskManagement";
import {keycloak} from "@/auth/keycloak";
import {Layout, Shape} from "plotly.js";
import "@/components/RiskManagementPlot/RiskManagementPlot.css"
import Plot from "@/components/Plot";
import {useColors} from "@/providers/ColorProvider";
import {useApiCall} from "@/hooks/useApiCall";

export default function RiskManagementPlot() {
    const [risks, setRisks] = useState<RiskDetail[]>([]);
    const {green, blue, red, black, gray} = useColors();
    const call = useApiCall();

    useEffect(() => {
        call(() => getRiskDetails(keycloak.token ?? ''), 'Risikomatrix laden').then(res => {
            if (res.ok) setRisks(res.data);
        });
    }, [call]);


    const MATRIX = [
        ["green", "green", "green", "green", "blue"],
        ["green", "green", "green", "blue", "blue"],
        ["green", "green", "blue", "blue", "red"],
        ["green", "blue", "blue", "red", "red"],
        ["blue", "blue", "red", "red", "red"],
    ];

    const filteredRisks = useMemo(() => {
        return risks.filter(risk =>
                risk.risk_probability != null &&
                risk.risk_impact != null
        );
    }, [risks]);

    const getMatrixColor = (col: number, row: number): string => {
        if (col < 0 || col > 4 || row < 0 || row > 4) {
            return gray;
        }

        const colorString = MATRIX[row][col];
        switch (colorString) {
            case "green":
                return green;
            case "blue":
                return blue;
            case "red":
                return red;
            default:
                return gray;
        }
    };

    const getMarkerColor = (risk: RiskDetail): string => {
        const col = Math.min(Math.floor(risk.risk_probability / 20), 4);
        const row = risk.risk_impact - 1;
        return getMatrixColor(col, row);
    }

    const createRect = (x0: number, x1: number, y0: number, y1: number, color: string, opacity: number): Partial<Shape> => ({
        type: 'rect',
        x0: x0,
        y0: y0,
        x1: x1,
        y1: y1,
        fillcolor: color,
        opacity: opacity,
        line: {
            width: 1,
            color: 'black'
        },
        layer: 'below'
    });

    const shapes: Partial<Shape>[] = [];

    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            const color = getMatrixColor(col, row);
            const x = col * 20;
            const y = row;
            shapes.push(createRect(x, x + 20, y, y + 1, color, 0.6));
        }
    }

    for (let row = 0; row < 5; row++) {
        const color = getMatrixColor(-1, row);
        shapes.push(createRect(-20, 0, row, row + 1, color, 0.2));
    }

    for (let row = 0; row < 5; row++) {
        const color = getMatrixColor(5, row);
        shapes.push(createRect(100, 120, row, row + 1, color, 0.2));
    }

    for (let col = -1; col < 6; col++) {
        const color = getMatrixColor(col, 5);
        const x = col * 20;
        shapes.push(createRect(x, x + 20, 5, 6, color, 0.2));
    }

    for (let col = -1; col < 6; col++) {
        const color = getMatrixColor(col, -1);
        const x = col * 20;
        shapes.push(createRect(x, x + 20, -1, 0, color, 0.2));
    }

    const layout: Partial<Layout> = {
        title: {
            text: '<b>Risikomatrix</b>',
            font: {
                size: 30
            }
        },
        shapes: shapes,
        xaxis: {
            title: {
                text: '<b>Eintrittswahrscheinlichkeit</b>',
                font: {
                    size: 22
                }
            },
            range: [-3, 103],
            ticksuffix: '%',
            showgrid: false,
            zeroline: false
        },
        yaxis: {
            title: {
                text: '<b>Auswirkung</b>',
                font: {
                    size: 22
                }
            },
            range: [-0.2, 5.2],
            tickvals: [0, 1, 2, 3, 4, 5],
            showgrid: false,
            zeroline: false
        },
        margin: {
            l: 50,
            r: 25,
            b: 50,
            t: 50,
        },
        hoverdistance: 5
    };

    const wrapText = (str: string, max: number) => {
        const words = str.split(' ');
        const lines = [];
        let currentLine = '';

        words.forEach(word => {
            if ((currentLine + word).length > max) {
                lines.push(currentLine.trim());
                currentLine = word + ' ';
            } else {
                currentLine += word + ' ';
            }
        });
        lines.push(currentLine.trim());
        return lines.join('<br>');
    };

    const getBubbleLabel = (name: string) => {
        const match = name.match(/\(([^)]+)\)/);
        return match ? match[1].trim() : name;
    };

    const plotData = [
        {
            x: filteredRisks?.map(r => r.risk_probability) || [],
            y: filteredRisks?.map(r => r.risk_impact) || [],
            mode: 'markers+text',
            type: 'scatter',
            name: 'Risiken',
            text: filteredRisks?.map(r => getBubbleLabel(r.topic_name)) || [],
            textposition: 'top center',
            textfont: {size: 12},
            cliponaxis: false,
            customdata: filteredRisks?.map(r =>
                    `<b>${r.topic_name}</b><br>${wrapText(r.iro_text, 50)}`) || [],
            marker: {
                color: filteredRisks?.map(r => getMarkerColor(r)) || black,
            },
            hovertemplate: '%{customdata}<br>Eintrittswahrscheinlichkeit: %{x}<br>Auswirkung: %{y}<extra></extra>'
        }
    ];

    return (
            <div className={"risk-plot-component container"}>
                <div className={"risk-plot-wrapper"}>
                    <Plot
                            data={plotData as any}
                            layout={layout}
                            config={{
                                displayModeBar: true,
                                modeBarButtons: [["toImage"]],
                                toImageButtonOptions: {
                                    format: "png",
                                    filename: "risikomatrix",
                                },
                            }}
                    />
                </div>

                <div className={"risk-plot-sidebar"}>
                    <div>
                        <h4>Legende</h4>
                        <h4>Eintrittswahrscheinlichkeit</h4>
                        <ul>
                            <li>0-20% - sehr unwahrscheinlich</li>
                            <li>21-40% - unwahrscheinlich</li>
                            <li>41-60% - wahrscheinlich</li>
                            <li>61-80% - höchstwahrscheinlich</li>
                            <li>81-100% - fast sicher</li>
                        </ul>
                        <br/>
                        <h4>Auswirkung (Zeit, Kosten, Qualität, Funktionalität)</h4>
                        <ul>
                            <li>1 - sehr gering</li>
                            <li>2 - gering</li>
                            <li>3 - mittel</li>
                            <li>4 - hoch</li>
                            <li>5 - sehr hoch</li>
                        </ul>
                    </div>
                </div>
            </div>
    )
}
