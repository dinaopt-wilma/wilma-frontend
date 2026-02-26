import React from "react";
import {full_topic} from "@/types/topic";
import "./FocusOverview.css";
import {YES} from "@/constants/topic_status";
import {getESGText} from "@/util/esg_text";

interface TopicOverviewProps {
    topics: full_topic[];
}

export const FocusOverview = ({topics}: TopicOverviewProps) => {
    const categories = ['E', 'S', 'G'];

    const getStats = (category: string) => {
        const predefined = topics.filter(t => {
            const code = t.Topic.code;
            return code.startsWith(category) && /\d/.test(code);
        });

        const selected = predefined.filter(t => t.status === YES).length;
        const total = predefined.length;

        return {selected, total};
    };

    return (
            <div className="topic-overview">
                {categories.map(cat => {
                    const {selected, total} = getStats(cat);
                    const percentage = total > 0 ? selected / total : 0;
                    const filledBoxes = Math.round(percentage * 10);

                    return (
                            <div key={cat} className="overview-item">
                                <span className="overview-text">
                                    {getESGText(cat)}:
                                </span>
                                <div className="overview-boxes">
                                    {[...Array(10)].map((_, i) => (
                                            <div
                                                    key={i}
                                                    className={`overview-box ${i < filledBoxes ? `filled-${i}` : 'empty'}`}
                                            />
                                    ))}
                                    <span className="overview-number">{selected} von {total} Themen ausgewählt</span>
                                </div>
                            </div>
                    );
                })}
            </div>
    );
};