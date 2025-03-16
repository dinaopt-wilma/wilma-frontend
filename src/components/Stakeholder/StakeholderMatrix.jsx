'use client';
import React, { useEffect, useState } from 'react';
import { StakeholderCategory } from '@/types/stakeholder';
import dynamic from "next/dynamic";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

const StakeholderMatrix = ({ stakeholders = [] }) => {
    const [graphData, setGraphData] = useState(null);
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const containerRef = React.useRef(null);

    // Track container size for responsive rendering
    useEffect(() => {
        if (!containerRef.current) return;

        const updateSize = () => {
            if (containerRef.current) {
                const width = containerRef.current.clientWidth;
                setContainerSize({
                    width: width,
                    height: Math.min(width, 600) // Keep reasonable aspect ratio
                });
            }
        };

        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    useEffect(() => {
        if (!stakeholders || stakeholders.length === 0 || containerSize.width === 0) {
            return;
        }

        const internalStakeholders = stakeholders.filter(s => s.category === StakeholderCategory.INTERNAL);
        const externalStakeholders = stakeholders.filter(s => s.category === StakeholderCategory.EXTERNAL);
        const quietStakeholders = stakeholders.filter(s => s.category === StakeholderCategory.QUIET);

        const traces = [
            {
                x: internalStakeholders.map(s => s.interest),
                y: internalStakeholders.map(s => s.impact),
                text: internalStakeholders.map(s => s.type),
                mode: 'markers+text',
                textposition: 'top center',
                type: 'scatter',
                name: 'Intern',
                marker: { size: 12, color: 'rgb(75, 192, 192)' }
            },
            {
                x: externalStakeholders.map(s => s.interest),
                y: externalStakeholders.map(s => s.impact),
                text: externalStakeholders.map(s => s.type),
                mode: 'markers+text',
                textposition: 'top center',
                type: 'scatter',
                name: 'Extern',
                marker: { size: 12, color: 'rgb(255, 159, 64)' }
            },
            {
                x: quietStakeholders.map(s => s.interest),
                y: quietStakeholders.map(s => s.impact),
                text: quietStakeholders.map(s => s.type),
                mode: 'markers+text',
                textposition: 'top center',
                type: 'scatter',
                name: 'Still',
                marker: { size: 12, color: 'rgb(153, 102, 255)' }
            }
        ];

        // Main quadrant lines
        const shapes = [
            // Horizontal line at y=3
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
                layer: 'below'  // Add this line
            },
            // Vertical line at x=3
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
                layer: 'below'  // Add this line
            },
            // X-axis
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
                layer: 'below'  // Add this line
            },
            // Y-axis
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
                layer: 'below'  // Add this line
            }
        ];

        // Annotations for the quadrants
        const annotations = [
            {
                x: 2,
                y: 2,
                xref: 'x',
                yref: 'y',
                text: 'Überwachen',
                showarrow: false,
                font: {
                    family: 'Arial',
                    size: 16,
                    color: 'rgba(150, 150, 150, 0.7)'
                }
            },
            {
                x: 4,
                y: 2,
                xref: 'x',
                yref: 'y',
                text: 'Informieren',
                showarrow: false,
                font: {
                    family: 'Arial',
                    size: 16,
                    color: 'rgba(150, 150, 150, 0.7)'
                }
            },
            {
                x: 2,
                y: 4,
                xref: 'x',
                yref: 'y',
                text: 'Zufriedenstellen',
                showarrow: false,
                font: {
                    family: 'Arial',
                    size: 16,
                    color: 'rgba(150, 150, 150, 0.7)'
                }
            },
            {
                x: 4,
                y: 4,
                xref: 'x',
                yref: 'y',
                text: 'Schlüsselfiguren',
                showarrow: false,
                font: {
                    family: 'Arial',
                    size: 16,
                    color: 'rgba(150, 150, 150, 0.7)'
                }
            }
        ];

        const layout = {
            title: 'Stakeholder Matrix',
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
                tickvals: [1, 2, 3, 4, 5],
                ticktext: ['1', '2', '3', '4', '5'],
                showgrid: false,
                zeroline: false
            },
            yaxis: {
                title: 'Einfluss',
                range: [0.5, 5.5],
                fixedrange: true,
                tickvals: [1, 2, 3, 4, 5],
                ticktext: ['1', '2', '3', '4', '5'],
                showgrid: false,
                zeroline: false
            },
            shapes: shapes,
            annotations: annotations,
            width: containerSize.width,
            height: containerSize.height,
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
    }, [stakeholders, containerSize]);

    if (!graphData) {
        return <div className="w-full h-96" ref={containerRef}>Lade Matrix...</div>;
    }

    return (
            <div className="border rounded-lg shadow-md w-full" ref={containerRef}>
                <Plot
                        data={graphData.data}
                        layout={graphData.layout}
                        config={{
                            displayModeBar: false,
                            responsive: true,
                            staticPlot: true
                        }}
                        className="w-full h-full"
                        useResizeHandler={true}
                        style={{ width: '100%', height: '100%' }}
                />
            </div>
    );
};

export default StakeholderMatrix;