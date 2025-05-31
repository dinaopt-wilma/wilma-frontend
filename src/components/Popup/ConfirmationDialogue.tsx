import React from 'react';
import './ConfirmationDialogue.css';

interface ConfirmationDialogueProps {
    isOpen: boolean;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    cancelText?: string;
    title?: string;
}

export const ConfirmationDialogue: React.FC<ConfirmationDialogueProps> = ({
                                                                              isOpen,
                                                                              message,
                                                                              onConfirm,
                                                                              onCancel,
                                                                              confirmText = "Ja",
                                                                              cancelText = "Nein",
                                                                              title = "ACHTUNG"
                                                                          }) => {
    if (!isOpen) return null;

    return (
            <div className="confirmation-overlay">
                <div className="confirmation-modal">
                    <div className="confirmation-content">
                        <h2 className="confirmation-title">{title}</h2>
                        <p className="confirmation-message">{message}</p>
                        <div className="confirmation-buttons">
                            <button
                                    className="confirmation-button cancel"
                                    onClick={onCancel}
                            >
                                {cancelText}
                            </button>
                            <button
                                    className="confirmation-button confirm"
                                    onClick={() => {
                                        onConfirm();
                                        onCancel();
                                    }}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
    );
};