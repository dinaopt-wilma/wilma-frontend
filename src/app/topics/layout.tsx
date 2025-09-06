'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import ProgressGuard from "@/components/ProgressGuard/ProgressGuard";
import ReactJoyride, {ACTIONS, CallBackProps, EVENTS, STATUS} from "react-joyride";
import {topicsJoyride} from "@/app/topics/joyride";
import {TopicContextProvider} from "@/app/topics/context";

export default function Topics_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    const [showLex, setShowLex] = useState<boolean>(false);
    const [tutorial, setTutorial] = useState<boolean>(false);
    const [stepIndex, setStepIndex] = useState(0);
    const [done, setDone] = useState<boolean>(false);

    const handleJoyrideCallback = (data: CallBackProps) => {
        // @ts-ignore
        if ([STATUS.FINISHED, STATUS.SKIPPED].includes(data.status)) {
            setTutorial(false);
            setStepIndex(0);
        }

        if (data.type === EVENTS.STEP_AFTER) {
            if (data.action === ACTIONS.NEXT) {
                setStepIndex(stepIndex + 1);
            } else if (data.action === ACTIONS.PREV) {
                setStepIndex(stepIndex - 1);
            }
        }

        if (data.action === ACTIONS.CLOSE) {
            setStepIndex(0);
            setTutorial(false);
        }
    };

    return (
            <TopicContextProvider done={done} setDone={setDone}>
                <div className={"h-[100vh] flex flex-col"}>
                    <LexChat enabled={showLex} setShowLex={setShowLex}/>
                    <Header
                            step={1}
                            area={"Identifikation der wesentlichen Themen"}
                            setShowLex={setShowLex}
                            helpText={"Ein Thema ist wesentlich, wenn es finanzielle Chancen oder Risiken für das " +
                                    "eigene Unternehmen birgt. Aber auch, wenn es große Auswirkungen auf die Gesellschaft " +
                                    "und die Umwelt hat."}
                            setTutorial={done ? undefined : setTutorial}
                    />
                    <div className={"h-[85vh]"}>
                        <ProgressGuard requiredStep={1}>
                            <ReactJoyride
                                    // @ts-ignore
                                    steps={topicsJoyride.steps}
                                    stepIndex={stepIndex}
                                    callback={handleJoyrideCallback}
                                    disableScrolling
                                    run={tutorial}
                                    scrollToFirstStep
                                    continuous
                                    showSkipButton
                                    hideCloseButton
                                    locale={{
                                        back: 'Zurück',
                                        close: 'Schließen',
                                        last: 'Fertig',
                                        next: 'Weiter',
                                        skip: 'Überspringen'
                                    }}
                                    styles={{
                                        options: {
                                            primaryColor: 'var(--wilma-green)',
                                            zIndex: 99999,
                                        },
                                    }}
                            />
                            {children}
                        </ProgressGuard>
                    </div>
                </div>
            </TopicContextProvider>
    )
}