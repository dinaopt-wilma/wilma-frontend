import ReactJoyride, {ACTIONS, CallBackProps, EVENTS, STATUS} from "react-joyride-react19-compat";
import React, {useState} from "react";

interface JoyrideProps {
    tutorial: boolean;
    setTutorial: (val: boolean) => void;
    steps: any;
}

const Joyride = ({tutorial, setTutorial, steps}: JoyrideProps) => {
    const [stepIndex, setStepIndex] = useState(0);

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
            <ReactJoyride
                    // @ts-ignore
                    steps={steps}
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
    )
}

export default Joyride;