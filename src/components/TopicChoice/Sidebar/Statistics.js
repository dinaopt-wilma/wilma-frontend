'use client'
import React from 'react';
import {YES} from "@/constants/topic_status";
import dynamic from "next/dynamic";
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });
import "../TopicContainer.css";

export const Statistics = (props) => {
    return (
        <div className={"plot"}>
            <Plot
                style={{width: "95%", margin: "10px"}}
                data={[
                    {
                        x: ["Umwelt", "Soziales", "Führung"],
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
                            color: ['#B01E45', '#71b127', '#3892B0']
                        }
                    },
                ]}
                layout={{title: 'Aktueller Fokus', autosize: false, width: 250, height: 300}}
            />
        </div>
    );
}