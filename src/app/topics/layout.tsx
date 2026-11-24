'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import {topicsJoyride} from "@/app/topics/joyride";
import {useTopicContext} from "@/providers/TopicContextProvider";
import Joyride from "@/components/Joyride";
import {TopicType} from "@/types/topic";

export default function Topics_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    const [showLex, setShowLex] = useState<boolean>(false);
    const [tutorial, setTutorial] = useState<boolean>(false);
    const {done, topicLevel} = useTopicContext();

    return (
            <div className="layout-container">
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={1}
                        area={"Identifikation der relevanten Themen"}
                        setShowLex={setShowLex}
                        helpText={
                            <div>
                                Ein Thema ist relevant, wenn es finanzielle Chancen oder Risiken für das <br/>
                                eigene Unternehmen bergen kann. Aber auch, wenn es große Auswirkungen auf die <br/>
                                Gesellschaft und die Umwelt haben kann.
                            </div>
                        }
                        setTutorial={done || !topicLevel || topicLevel !== TopicType.ESRS ? undefined : setTutorial}
                />
                <div className="layout-children-container">
                    <Joyride tutorial={tutorial} setTutorial={setTutorial} steps={topicsJoyride.steps}/>
                    {children}
                </div>
            </div>
    )
}