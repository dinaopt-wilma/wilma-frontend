'use client';
import React, {useEffect, useMemo, useState} from 'react';
import {StakeholderCategory} from '@/types/preparation/stakeholder';
import Plot from "@/components/Plot";
import {calculateJitteredData} from "@/util/jitter";

const StakeholderMatrix = ({stakeholders = []}) => {
    const [graphData, setGraphData] = useState(null);

    const rootStyles = useMemo(() => getComputedStyle(document.documentElement), []);
    const green = useMemo(
            () => rootStyles.getPropertyValue("--wilma-green").trim(), [rootStyles]
    );
    const red = useMemo(
            () => rootStyles.getPropertyValue("--wilma-red").trim(), [rootStyles]
    );
    const blue = useMemo(
            () => rootStyles.getPropertyValue("--wilma-blue").trim(), [rootStyles]
    );

    useEffect(() => {
        if (!stakeholders) {
            setGraphData(null);
            return;
        }

        const jitteredAll = calculateJitteredData(stakeholders, 'interest', 'impact');

        const internalStakeholders = jitteredAll.filter(s => s.category === StakeholderCategory.INTERNAL);
        const externalStakeholders = jitteredAll.filter(s => s.category === StakeholderCategory.EXTERNAL);
        const quietStakeholders = jitteredAll.filter(s => s.category === StakeholderCategory.QUIET);

        const traces = [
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
                },
                layer: 'below'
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
                },
                layer: 'below'
            },
            {
                type: 'line',
                x0: 0.5,
                y0: 0.5,
                x1: 5.5,
                y1: 0.5,
                line: {
                    color: 'rgba(0, 0, 0, 1)',
                    width: 2
                },
                layer: 'below'
            },
            {
                type: 'line',
                x0: 0.5,
                y0: 0.5,
                x1: 0.5,
                y1: 5.5,
                line: {
                    color: 'rgba(0, 0, 0, 1)',
                    width: 2
                },
                layer: 'below'
            }
        ];

        const annotations = [
            createAnnotation(2, 2, 'Überwachen'),
            createAnnotation(4, 2, 'Informieren'),
            createAnnotation(2, 4, 'Zufriedenstellen'),
            createAnnotation(4, 4, 'Schlüsselfiguren')
        ];

        const layout = {
            title: 'Stakeholder-Matrix',
            showlegend: true,
            legend: {
                x: 1.05,
                y: 1,
                xanchor: 'left',
                yanchor: 'top'
            },
            hovermode: 'closest',
            xaxis: {
                title: 'Interesse',
                range: [0.5, 5.5],
                fixedrange: true,
                tickvals: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                ticktext: ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5'],
                showgrid: false,
                zeroline: false
            },
            yaxis: {
                title: 'Einfluss',
                range: [0.5, 5.5],
                fixedrange: true,
                tickvals: [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
                ticktext: ['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5'],
                showgrid: false,
                zeroline: false
            },
            shapes: shapes,
            annotations: annotations,
            margin: {
                l: 50,
                r: 50,
                b: 50,
                t: 80,
            },
            autosize: true
        };

        setGraphData({
            data: traces,
            layout: layout
        });
    }, [stakeholders]);

    const createTrace = (stakeholders, name, color) => {
        return {
            x: stakeholders.map(s => s.x_jittered),
            y: stakeholders.map(s => s.y_jittered),
            text: stakeholders.map(s => s.type),
            mode: 'markers',
            textposition: 'top center',
            type: 'scatter',
            name,
            cliponaxis: false,
            marker: {
                size: 18,
                color,
                line: {
                    width: 1.5,
                    color: "black",
                },
            },
            customdata: stakeholders.map(s => [s.interest, s.impact]),
            hovertemplate: '<b>%{text}</b><br>Interesse: %{customdata[0]}<br>Einfluss: %{customdata[1]}<extra></extra>'
        };
    };

    const createAnnotation = (x, y, text) => ({
        x, y,
        xref: 'x',
        yref: 'y',
        text,
        showarrow: false,
        font: {
            family: 'Arial',
            size: 16,
            color: 'rgba(150, 150, 150, 0.7)'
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
                            displayModeBar: false,
                            responsive: true
                        }}
                        useResizeHandler={true}
                        style={{width: '100%', height: '100%'}}
                />
            </div>
    );
};

export default StakeholderMatrix;