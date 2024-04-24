'use client'
import React from 'react';
import {YES} from "@/constants/topic_status";
import "../TopicContainer.css";
import dynamic from "next/dynamic";
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export const Statistics = (props) => {
    return (
        <div className={"plot"}>
            <Plot
                style={{width: "95%", margin: "10px"}}
                data={[
                    {
                        x: ["Ökonomie", "Ökologie", "Soziales"],
                        y: [
                            props.topics.filter((topic) => {
                                if (topic.area === "1 - Ökonomie" && topic.status === YES)
                                    return topic;
                            }).length,
                            props.topics.filter((topic) => {
                                if (topic.area === "2 - Ökologie" && topic.status === YES)
                                    return topic;
                            }).length,
                            props.topics.filter((topic) => {
                                if (topic.area === "3 - Soziales" && topic.status === YES)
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