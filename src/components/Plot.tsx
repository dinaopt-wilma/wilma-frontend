import React, {useMemo} from 'react';
import dynamic from 'next/dynamic';
import {useTheme} from "@/providers/ThemeProvider";

const PlotlyComponent = dynamic(() => import('react-plotly.js'), {ssr: false});

// @ts-ignore
const Plot = ({data, layout = {}, config = {}, ...props}) => {
    const {isDark} = useTheme();

    const primaryColor = useMemo(() => {
        return getComputedStyle(document.documentElement)
                .getPropertyValue('--clr-primary-lt')
                .trim();
    }, []);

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

    return (
            <PlotlyComponent
                    data={data}
                    // @ts-ignore
                    layout={themedLayout}
                    config={config}
                    {...props}
            />
    );
};

export default Plot;