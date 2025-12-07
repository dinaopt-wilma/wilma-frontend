'use client';

import React, {useMemo} from 'react';
import dynamic from 'next/dynamic';
import {YES} from '@/constants/topic_status';
import {full_topic} from "@/types/topic";

// @ts-ignore
const Plot = dynamic(() => import('react-plotly.js'), {ssr: false});

type StatisticsProps = {
    topics: full_topic[];
};

export const Statistics: React.FC<StatisticsProps> = ({topics}) => {
    const envTopics = useMemo(() => topics.filter(t => t.Topic.code.startsWith('E')), [topics]);
    const socialTopics = useMemo(() => topics.filter(t => t.Topic.code.startsWith('S')), [topics]);
    const govTopics = useMemo(() => topics.filter(t => t.Topic.code.startsWith('G')), [topics]);

    if (!topics || topics.length === 0) return null;

    const rootStyles = getComputedStyle(document.documentElement);
    const colorEnvironment = rootStyles.getPropertyValue('--wilma-red').trim();
    const colorSocial = rootStyles.getPropertyValue('--wilma-green').trim();
    const colorGovernance = rootStyles.getPropertyValue('--wilma-blue').trim();

    const computeRatio = (arr: typeof topics) => {
        const yesCount = arr.filter(t => t.status === YES).length;
        return arr.length > 0 ? yesCount / arr.length : 0;
    };

    const ratios = [computeRatio(envTopics), computeRatio(socialTopics), computeRatio(govTopics)];

    return (
            <div className="plot">
                <Plot
                        // @ts-ignore
                        style={{width: '95%', margin: '10px'}}
                        data={[
                            {
                                x: ['E', 'S', 'G'],
                                y: ratios,
                                text: ratios.map(r => r.toFixed(2)),
                                type: 'bar',
                                marker: {
                                    color: [colorEnvironment, colorSocial, colorGovernance],
                                },
                            },
                        ]}
                        layout={{
                            // @ts-ignore
                            title: 'Aktueller Fokus',
                            yaxis: {range: [0, 1]},
                            autosize: false,
                            width: 250,
                            height: 300,
                        }}
                />
            </div>
    );
};
