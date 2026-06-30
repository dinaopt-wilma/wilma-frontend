'use client';
import React, {useMemo} from 'react';
import dynamic from 'next/dynamic';
import {useTheme} from "@/providers/ThemeProvider";
import {useColors} from "@/providers/ColorProvider";

const PlotlyComponent = dynamic(() => import('react-plotly.js'), {ssr: false});

const Plot = ({data = [], layout = {}, config = {}, ...props}: any) => {
    const {isDark} = useTheme();
    const {primaryColor} = useColors();

    const themedLayout = useMemo(() => {
        const axisDefaults = {
            fixedrange: true,
            zeroline: true,
            tickfont: {color: isDark ? '#ddd' : '#444'}
        };

        return {
            autosize: true,
            showLegend: true,
            template: isDark ? 'plotly_dark' : 'plotly_white',
            paper_bgcolor: isDark ? '#262727' : primaryColor,
            plot_bgcolor: isDark ? '#262727' : primaryColor,
            margin: {l: 50, r: 50, t: 80, b: 50},
            ...layout,
            font: {
                family: 'Inter, Arial, sans-serif',
                color: isDark ? '#fff' : '#000',
                ...layout.font
            },
            xaxis: {...axisDefaults, ...layout.xaxis},
            yaxis: {...axisDefaults, ...layout.yaxis},
            ...(layout.polar ? {
                polar: {
                    bgcolor: isDark ? '#262727' : primaryColor,
                    ...layout.polar,
                    radialaxis: {
                        tickfont: axisDefaults.tickfont,
                        ...layout.polar.radialaxis,
                    },
                    angularaxis: {
                        tickfont: axisDefaults.tickfont,
                        ...layout.polar.angularaxis,
                    },
                }
            } : {}),
        };
    }, [layout, isDark]);

    const mergedConfig = useMemo(() => ({
        displayModeBar: false,
        responsive: true,
        scrollZoom: false,
        displaylogo: false,
        draggable: false,
        editable: false,
        staticPlot: false,
        ...config
    }), [config]);

    const processedData = useMemo(() => {
        return data.map((trace: any) => ({
            ...trace,
            cliponaxis: false,
            marker: {
                size: 18,
                line: {width: 1.5, color: '#000'},
                cliponaxis: false,
                ...trace.marker
            }
        }));
    }, [data]);

    return (
            <PlotlyComponent
                    data={processedData}
                    layout={themedLayout}
                    config={mergedConfig}
                    useResizeHandler={true}
                    style={{width: '100%', height: '100%', ...props.style}}
                    {...props}
            />
    );
};

export default Plot;