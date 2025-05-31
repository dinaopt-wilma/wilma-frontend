'use client'
import React, {useMemo} from 'react';
import {YES} from "@/constants/topic_status";
import dynamic from "next/dynamic";
import "../TopicContainer.css";

const Plot = dynamic(() => import("react-plotly.js"), {ssr: false});

export const Statistics = (props) => {
    const rootStyles = getComputedStyle(document.documentElement);
    const colorEnvironment = rootStyles.getPropertyValue('--enviroment').trim();
    const colorSocial = rootStyles.getPropertyValue('--social').trim();
    const colorGovernance = rootStyles.getPropertyValue('--governance').trim();

    const envTopics = useMemo(() => props.topics.filter(t => t.Topic.code.startsWith("E")), [props.topics]);
    const socialTopics = useMemo(() => props.topics.filter(t => t.Topic.code.startsWith("S")), [props.topics]);
    const govTopics = useMemo(() => props.topics.filter(t => t.Topic.code.startsWith("G")), [props.topics]);

    if (!props.topics || props.topics.length === 0) {
        return null;
    }
    return (
        <div className={"plot"}>
            <Plot
                style={{width: "95%", margin: "10px"}}
                data={[
                    {
                        x: ["E", "S", "G"],
                        y: [
                            envTopics.filter((topic) =>
                                topic.status === YES
                            ).length / envTopics.length,
                            socialTopics.filter((topic) =>
                                topic.status === YES
                            ).length / socialTopics.length,
                            govTopics.filter((topic) =>
                                topic.status === YES
                            ).length / govTopics.length,
                        ],
                        text: [
                            `${Number(envTopics.filter((topic) =>
                                topic.status === YES
                            ).length / envTopics.length).toFixed(2)}`,
                            `${Number(socialTopics.filter((topic) =>
                                topic.status === YES
                            ).length / socialTopics.length).toFixed(2)}`,
                            `${Number(govTopics.filter((topic) =>
                                topic.status === YES
                            ).length / govTopics.length).toFixed(2)}`,
                        ],
                        type: 'bar',
                        marker: {
                            color: [colorEnvironment, colorSocial, colorGovernance]
                        }
                    },
                ]}
                layout={{title: 'Aktueller Fokus', yaxis: {range: [0, 1]}, autosize: false, width: 250, height: 300}}
            />
        </div>
    );
}