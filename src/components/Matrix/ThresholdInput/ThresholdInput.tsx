import React, {useEffect, useRef} from "react";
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
                                                       }) => {
    const sliderRef = useRef<HTMLInputElement>(null);

    const updateSliderBackground = () => {
        if (sliderRef.current) {
            const min = parseFloat(sliderRef.current.min);
            const max = parseFloat(sliderRef.current.max);
            const val = parseFloat(sliderRef.current.value);
            let percentage = ((val - min) / (max - min)) * 100;
            if (val < 2) percentage += 5;
            if (val === 2) percentage += 1;
            if (val > 4 && val !== 5) percentage -= 2;
            sliderRef.current.style.background = `linear-gradient(to right, var(--wilma-green) ${percentage}%, var(--clr-primary-ltr) ${percentage}%)`;
        }
    };

    useEffect(() => {
        updateSliderBackground();
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onValueChange(e);
        updateSliderBackground();
    };

    return (
            <div className="section">
                <h4>{label}:</h4>
                <input
                        ref={sliderRef}
                        type="range"
                        value={value}
                        onChange={handleChange}
                        min="1"
                        max="5"
                        step="0.5"
                        className="slider"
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
};

export default React.memo(ThresholdInput);