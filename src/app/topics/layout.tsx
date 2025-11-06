'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import {topicsJoyride} from "@/app/topics/joyride";
import {TopicContextProvider} from "@/app/topics/context";
import Joyride from "@/components/Joyride";

export default function Topics_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    const [showLex, setShowLex] = useState<boolean>(false);
    const [tutorial, setTutorial] = useState<boolean>(false);
    const [done, setDone] = useState<boolean>(false);

    return (
            <TopicContextProvider done={done} setDone={setDone}>
                <div className="layout-container">
                    <LexChat enabled={showLex} setShowLex={setShowLex}/>
                    <Header
                            step={1}
                            area={"Identifikation der wesentlichen Themen"}
                            setShowLex={setShowLex}
                            helpText={
                                <div>
                                    Ein Thema ist wesentlich, wenn es finanzielle Chancen oder Risiken für das <br/>
                                    eigene Unternehmen birgt. Aber auch, wenn es große Auswirkungen auf die <br/>
                                    Gesellschaft und die Umwelt hat.
                                </div>
                            }
                            setTutorial={done ? undefined : setTutorial}
                    />
                    <div className="layout-children-container">
                        <Joyride tutorial={tutorial} setTutorial={setTutorial} steps={topicsJoyride.steps}/>
                        {children}
                    </div>
                </div>
            </TopicContextProvider>
    )
}