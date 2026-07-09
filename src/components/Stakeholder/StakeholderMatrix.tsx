'use client';
import React, {useEffect, useState} from 'react';
import {Stakeholder, StakeholderCategory} from '@/types/preparation/stakeholder';
import Plot from "@/components/Plot";
import {calculateJitteredData} from "@/util/jitter";
import {useColors} from "@/providers/ColorProvider";
import type {PlotData} from 'plotly.js';

interface GraphData {
    data: any[];
    layout: any;
}

type NumberedStakeholder = Stakeholder & { rowNumber: number };

const StakeholderMatrix = ({stakeholders = []}: { stakeholders: Stakeholder[] }) => {
    const [graphData, setGraphData] = useState<GraphData | null>(null);
    const {red, green, blue} = useColors();

    useEffect(() => {
        if (!stakeholders) {
            setGraphData(null);
            return;
        }

        const numberedStakeholders: NumberedStakeholder[] = stakeholders.map((stakeholder, index) => ({
            ...stakeholder,
            rowNumber: index + 1
        }));

        const jitteredAll = calculateJitteredData(numberedStakeholders, 'interest', 'impact');

        const internalStakeholders = jitteredAll.filter(s => s.category === StakeholderCategory.INTERNAL);
        const externalStakeholders = jitteredAll.filter(s => s.category === StakeholderCategory.EXTERNAL);
        const quietStakeholders = jitteredAll.filter(s => s.category === StakeholderCategory.QUIET);

        const traces = [
            createQuadrantLabelTrace(),
            createTrace(internalStakeholders, 'Intern', green),
            createTrace(externalStakeholders, 'Extern', red),
            createTrace(quietStakeholders, 'Still', blue)
        ];

        const shapes = [
            {
                type: 'line',
                x0: 0.5,
                y0: 3,
                x1: 5.5,
                y1: 3,
                line: {
                    color: 'rgba(0, 0, 0, 0.7)',
                    width: 2,
                    dash: 'dash'
                }
            },
            {
                type: 'line',
                x0: 3,
                y0: 0.5,
                x1: 3,
                y1: 5.5,
                line: {
                    color: 'rgba(0, 0, 0, 0.7)',
                    width: 2,
                    dash: 'dash'
                }
            }
        ];

        const layout = {
            title: 'Stakeholder-Matrix',
            xaxis: {
                title: 'Interesse',
                range: [0.5, 5.5],
                tickvals: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                ticktext: ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5']
            },
            yaxis: {
                title: 'Einfluss',
                range: [0.5, 5.5],
                tickvals: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                ticktext: ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5']
            },
            shapes: shapes
        };

        setGraphData({
            data: traces,
            layout: layout
        });
    }, [stakeholders]);

    const createTrace = (stakeholders: any[], name: string, color: any) => {
        return {
            x: stakeholders.map(s => s.x_jittered),
            y: stakeholders.map(s => s.y_jittered),
            text: stakeholders.map(s => String(s.rowNumber)),
            mode: 'markers+text',
            textposition: 'top center',
            type: 'scatter',
            name,
            marker: {color},
            textfont: {color: '#000', size: 12},
            customdata: stakeholders.map(s => [s.type, s.interest, s.impact]),
            hovertemplate: '<b>%{customdata[0]}</b><br>Interesse: %{customdata[1]}<br>Einfluss: %{customdata[2]}<extra></extra>'
        };
    };

    const createQuadrantLabelTrace = (): Partial<PlotData> => ({
        x: [2, 4, 2, 4],
        y: [2, 2, 4, 4],
        text: ['Überwachen', 'Informieren', 'Zufriedenstellen', 'Schlüsselfiguren'],
        mode: 'text',
        type: 'scatter',
        hoverinfo: 'skip',
        showlegend: false,
        textfont: {
            size: 16,
        }
    });

    if (!graphData) {
        return <div className="h-96">Keine Daten verfügbar.</div>;
    }

    return (
            <div className="border rounded-lg shadow-md w-full">
                <Plot
                        data={graphData.data}
                        layout={graphData.layout}
                        config={{
                            displayModeBar: true,
                            modeBarButtons: [["toImage"]],
                            toImageButtonOptions: {
                                format: "png",
                                filename: "stakeholdermatrix",
                            },
                        }}
                />
            </div>
    );
};

export default StakeholderMatrix;