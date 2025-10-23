import React from "react";
import "./ThresholdInput.css";
import TextareaAutosize from "react-textarea-autosize";

interface ThresholdInputProps {
    label: string;
    value: number;
    reason: string;
    onValueChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onReasonChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const ThresholdInput: React.FC<ThresholdInputProps> = ({
                                                           label,
                                                           value,
                                                           reason,
                                                           onValueChange,
                                                           onReasonChange,
                                                       }) => (
        <div className="section">
            <h4>{label}:</h4>
            <input
                    type="range"
                    value={value}
                    onChange={onValueChange}
                    min="1"
                    max="5"
                    step="0.5"
                    className="threshold-slider"
            />
            <div className="threshold">{value}</div>
            <TextareaAutosize
                    value={reason}
                    placeholder="Begründung für den Schwellenwert"
                    onChange={onReasonChange}
                    minRows={3}
                    className="threshold-reason"
            />
        </div>
);

export default React.memo(ThresholdInput);