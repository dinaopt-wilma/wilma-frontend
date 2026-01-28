'use client'
import {useEffect, useMemo, useState} from "react";
import {getRiskDetails} from "@/api/sustainability/riskManagement";
import {keycloak} from "@/auth/keycloak";
import {Layout, Shape} from "plotly.js";
import "@/components/RiskManagementPlot/RiskManagementPlot.css"
import Plot from "@/components/Plot";

export default function RiskManagementPlot() {
    const [risks, setRisks] = useState<RiskDetail[]>([]);
    const [error, setError] = useState<string>();

    const colors = useMemo(() => {
        const styles = getComputedStyle(document.documentElement);
        return {
            green: styles.getPropertyValue('--wilma-green'),
            blue: styles.getPropertyValue('--wilma-blue'),
            red: styles.getPropertyValue('--wilma-red'),
            black: styles.getPropertyValue('--black')
        };
    }, []);

    useEffect(() => {
        getRiskDetails(keycloak.token ?? '').then((resRisks) => setRisks(resRisks)).catch(() => setError("Fehler beim laden der Matrix"));
    }, []);

    const getMatrixBlock = (probability: number, impact: number) => {
        let col = Math.min(Math.floor(probability / 20), 4);
        let row = impact - 1;

        const matrix = [
            ["green", "green", "green", "green", "blue"],
            ["green", "green", "green", "blue", "blue"],
            ["green", "green", "blue", "blue", "red"],
            ["green", "blue", "blue", "red", "red"],
            ["blue", "blue", "red", "red", "red"],
        ]

        return matrix[row][col]
    }

    const filteredRisks = useMemo(() => {
        return risks.filter(risk =>
                risk.risk_probability != null &&
                risk.risk_impact != null
        );
    }, [risks]);

    const getMarkerColor = (risk: RiskDetail) => {
        const blockColor = getMatrixBlock(risk.risk_probability, risk.risk_impact);

        switch (blockColor) {
            case "green":
                return colors.green;
            case "blue":
                return colors.blue;
            case "red":
                return colors.red;
            default:
                return colors.black;
        }
    }

    const createRect = (x0: number, x1: number, y0: number, y1: number, color: string): Partial<Shape> => ({
        type: 'rect',
        x0: x0,
        y0: y0,
        x1: x1,
        y1: y1,
        fillcolor: color,
        opacity: 0.6,
        line: {
            width: 1,
            color: 'black'
        },
        layer: 'below'
    });

    const shapes: Partial<Shape>[] = [];
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            let color = colors.blue;
            if (col < row) {
                color = colors.green;
            } else if (col > row + 1) {
                color = colors.red;
            }

            const x = col * 20;
            const y = 4.5 - row;
            shapes.push(createRect(x, x + 20, y, y + 1, color));
        }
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
            range: [0, 100],
            fixedrange: true,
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
            range: [0.5, 5.5],
            fixedrange: true,
            tickvals: [1, 2, 3, 4, 5],
            showgrid: false,
            zeroline: false
        },
        legend: {
            x: -0.3,
            y: 0.5,
        },
        margin: {
            l: 50,
            r: 25,
            b: 50,
            t: 50,
        },
        hovermode: 'closest',
        hoverdistance: 5,
        autosize: true,
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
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

    const plotData = [
        {
            x: filteredRisks?.map(r => r.risk_probability) || [],
            y: filteredRisks?.map(r => r.risk_impact) || [],
            mode: 'markers+text',
            type: 'scatter',
            name: 'Risiken',
            customdata: filteredRisks?.map(r =>
                    `<b>${r.topic_name}</b><br>${wrapText(r.iro_text, 50)}`) || [],
            textposition: 'top',
            textfont: {
                color: colors.black
            },
            cliponaxis: false,
            marker: {
                color: filteredRisks?.map(r => getMarkerColor(r)) || colors.black,
                size: 18,
                symbol: 'circle',
                line: {
                    width: 1.5,
                    color: "black",
                },
            },
            hovertemplate: '%{customdata}<br>Eintrittswahrscheinlichkeit: %{x}<br>Auswirkung: %{y}<extra></extra>'
        }
    ];

    if (error) {
        return (
                <div className={"loading-state"}>{error}</div>
        )
    }

    return (
            <div className={"risk-plot-component container"}>
                <div className={"risk-plot-wrapper"}>
                    <Plot
                            data={plotData as any}
                            layout={layout}
                            config={{
                                displayModeBar: false,
                                responsive: true,
                                scrollZoom: false,
                            }}
                            useResizeHandler={true}
                            style={{width: '100%', height: '100%'}}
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

