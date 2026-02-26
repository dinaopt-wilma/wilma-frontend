import React, {useState} from "react";
import {ListContainer} from "./ListContainer";
import './TopicTree.css';
import {getESGText} from "@/util/esg_text";
import {full_topic} from "@/types/topic";

const AREAS = ['E', 'S', 'G'] as const;
type AreaKey = typeof AREAS[number];

export const TopicTree = ({topics, updateTopic}: { topics: full_topic[], updateTopic: any }) => {
    const [expanded, setExpanded] = useState<Record<AreaKey, boolean>>({E: true, S: false, G: false});

    if (!topics) return null;

    return (
            <div className="topic-tree">
                <div className="item-container">
                    {AREAS.map(area => (
                            <ListContainer
                                    key={area}
                                    var={expanded[area]}
                                    setVar={(val) => setExpanded(prev => ({...prev, [area]: val}))}
                                    updateTopic={updateTopic}
                                    topics={topics}
                                    areaString={area}
                                    header={getESGText(area)}
                            />
                    ))}
                </div>
            </div>
    );
};