'use client'
import React from 'react';
import {YES} from "@/constants/topic_status";
import dynamic from "next/dynamic";
import "../TopicContainer.css";

const Plot = dynamic(() => import("react-plotly.js"), {ssr: false});

export const Statistics = (props) => {
    const rootStyles = getComputedStyle(document.documentElement);
    const colorEnviroment = rootStyles.getPropertyValue('--enviroment').trim();
    const colorSocial = rootStyles.getPropertyValue('--social').trim();
    const colorGovernance = rootStyles.getPropertyValue('--governance').trim();
    return (
        <div className={"plot"}>
            <Plot
                style={{width: "95%", margin: "10px"}}
                data={[
                    {
                        x: ["E", "S", "G"],
                        y: [
                            props.topics.filter((topic) => {
                                if (topic.Topic.code.startsWith("E") && topic.status === YES)
                                    return topic;
                            }).length,
                            props.topics.filter((topic) => {
                                if (topic.Topic.code.startsWith("S") && topic.status === YES)
                                    return topic;
                            }).length,
                            props.topics.filter((topic) => {
                                if (topic.Topic.code.startsWith("G") && topic.status === YES)
                                    return topic;
                            }).length
                        ],
                        type: 'bar',
                        marker: {
                            color: [colorEnviroment, colorSocial,colorGovernance]
                        }
                    },
                ]}
                layout={{title: 'Aktueller Fokus', autosize: false, width: 250, height: 300}}
            />
        </div>
    );
}