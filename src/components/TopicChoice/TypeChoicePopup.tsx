import React, {useState} from 'react';
import {useTopicContext} from "@/providers/TopicContextProvider";
import {ConfirmationDialogue} from "@/components/Popup/ConfirmationDialogue";
import {TopicType} from "@/types/topic";

export const TypeChoicePopup = () => {
    const [showPopup, setShowPopup] = useState(true);
    const [step, setStep] = useState(1);
    const {setTopicLevel} = useTopicContext();

    const handleReportingChoice = (choice: TopicType) => {
        if (choice !== TopicType.ESRS) {
            setStep(2);
        } else {
            setTopicLevel(choice);
            setShowPopup(false);
        }
    };

    const handleModuleChoice = (choice: TopicType) => {
        setTopicLevel(choice);
        setShowPopup(false);
    };

    if (!showPopup) return null

    return (
            <div className="popup-overlay">
                <div className="popup-container">
                    {step === 1 ? (
                            <ConfirmationDialogue
                                    isOpen={showPopup}
                                    message={"Möchten Sie nach ESRS oder VSME berichten?"}
                                    confirmText={"VSME"}
                                    cancelText={"ESRS"}
                                    onConfirm={() => {
                                        handleReportingChoice(TopicType.VSME_BASE);
                                    }}
                                    onCancel={() => {
                                        handleReportingChoice(TopicType.ESRS);
                                    }}
                                    title={""}
                            />
                    ) : (
                            <ConfirmationDialogue
                                    isOpen={showPopup}
                                    message={"Möchten Sie nur das Basismodul oder auch das umfassende Modul bearbeiten?"}
                                    confirmText={"Nur Basis"}
                                    cancelText={"Umfassend"}
                                    onConfirm={() => handleModuleChoice(TopicType.VSME_BASE)}
                                    onCancel={() => handleModuleChoice(TopicType.VSME_EXTRA)}
                                    title={""}
                            />
                    )}
                </div>
            </div>
    );
}