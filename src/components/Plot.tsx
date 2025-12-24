import React, {useEffect, useMemo, useState} from 'react';
import dynamic from 'next/dynamic';
import {useTheme} from "@/providers/ThemeProvider";

const PlotlyComponent = dynamic(() => import('react-plotly.js'), {ssr: false});

// @ts-ignore
const Plot = ({data, layout = {}, config = {}, ...props}) => {
    const {isDark} = useTheme();
    const [revision, setRevision] = useState(0);

    const primaryColor = useMemo(() => {
        if (typeof window !== 'undefined') {
            return getComputedStyle(document.documentElement)
                    .getPropertyValue('--clr-primary-lt')
                    .trim();
        }
        return '#fff';
    }, []);

    // force re-render when the theme changes
    useEffect(() => {
        setRevision(prev => prev + 1);
    }, [isDark]);

    const themedLayout = useMemo(() => {
        return {
            ...layout,
            template: isDark ? 'plotly_dark' : 'plotly_white',
            paper_bgcolor: isDark ? '#262727' : primaryColor,
            plot_bgcolor: isDark ? '#262727' : primaryColor,
            font: {
                // @ts-ignore
                ...layout.font,
                color: isDark ? '#fff' : '#000'
            }
        };
    }, [layout, isDark]);

    const themedConfig = useMemo(() => {
        return {
            ...config,
        };
    }, [config]);

    return (
            <PlotlyComponent
                    data={data}
                    // @ts-ignore
                    layout={themedLayout}
                    config={themedConfig}
                    revision={revision}
                    {...props}
            />
    );
};

export default Plot;