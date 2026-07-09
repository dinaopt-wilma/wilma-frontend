'use client';
import React, {useEffect, useMemo, useState} from 'react';
import {keycloak} from '@/auth/keycloak';
import {getPreCheck} from '@/api/sustainability/preCheck';
import {PreCheckAnswerOption, PreCheckQuestion, PreCheckSection} from '@/types/sustainability/preCheck';
import {useTheme} from '@/providers/ThemeProvider';
import {useColors} from '@/providers/ColorProvider';
import Plot from '@/components/Plot';
import '@/components/PreCheck/MaturityPlot.css';
import {useApiCall} from '@/hooks/useApiCall';

const RADAR_SCORE: Record<PreCheckAnswerOption, number> = {
    [PreCheckAnswerOption.EMPTY]: 0,
    [PreCheckAnswerOption.NOT_RECORDED]: 33,
    [PreCheckAnswerOption.PARTIALLY_RECORDED]: 67,
    [PreCheckAnswerOption.FULLY_RECORDED]: 100,
};

const AXES = [
    {section: PreCheckSection.GENERAL, label: 'Allgemein', deg: 0},
    {section: PreCheckSection.ENVIRONMENT, label: 'Environment', deg: 90},
    {section: PreCheckSection.SOCIAL, label: 'Social', deg: 180},
    {section: PreCheckSection.GOVERNANCE, label: 'Governance', deg: 270},
];

function calcSectionScore(questions: PreCheckQuestion[], section: PreCheckSection): number {
    const qs = questions.filter(q => q.section === section);
    if (!qs.length) return 0;
    return qs.reduce((sum, q) => sum + (q.answer ? RADAR_SCORE[q.answer] : 0), 0) / qs.length;
}

export default function MaturityPlot() {
    const {isDark} = useTheme();
    const {green, darkerGreen} = useColors();
    const [questions, setQuestions] = useState<PreCheckQuestion[]>([]);
    const call = useApiCall();

    useEffect(() => {
        call(() => getPreCheck(keycloak.token ?? ''), 'Pre-Check laden').then(res => {
            if (res.ok) setQuestions(res.data);
        });
    }, [call]);

    const scores = useMemo(
            () => AXES.map(({section}) => calcSectionScore(questions, section)),
            [questions]
    );

    const labelColor = isDark ? '#ddd' : '#444';

    const data = [
        {
            type: 'scatterpolar',
            r: [...scores, scores[0]],
            theta: [...AXES.map(a => a.deg), AXES[0].deg],
            fill: 'toself',
            line: {color: darkerGreen},
            fillcolor: `${green.trim()}30`,
            marker: {size: 7},
            hoverinfo: 'skip',
        },
        {
            type: 'scatterpolar',
            mode: 'text',
            r: [33, 67, 100],
            theta: [45, 45, 45],
            text: ['Neuling', 'Auftreibender', 'Vorreiter'],
            textposition: 'middle right',
            textfont: {size: 14, color: labelColor},
            hoverinfo: 'skip',
            showlegend: false,
            marker: {size: 0},
        },
    ];

    const layout = {
        polar: {
            radialaxis: {
                visible: true,
                range: [0, 100],
                showticklabels: false,
                tickvals: [33, 67, 100],
                showline: false,
                ticks: '',
            },
            angularaxis: {
                type: 'linear',
                tickvals: AXES.map(a => a.deg),
                ticktext: AXES.map(a => a.label),
                direction: 'clockwise',
                rotation: 90,
                tickfont: {size: 16}
            },
        },
        showlegend: false,
        dragmode: false,
        margin: {l: 80, r: 80, t: 50, b: 60},
    };

    return (
            <div className="maturity-model-wrapper">
                <h1>Reifegradmodell</h1>
                <Plot
                        data={data}
                        layout={layout}
                        config={{
                            displayModeBar: true,
                            modeBarButtons: [["toImage"]],
                            toImageButtonOptions: {
                                format: "png",
                                filename: "reifegradmodell",
                            },
                        }}
                />
            </div>
    );
}