import React from "react";
import "./ProgressBar.css";

const ProgressBar: React.FC<progress> = ({current, total, asSteps}) => {
    const percentage = Math.min((current / total) * 100, 100);

    if (isNaN(percentage)) {
        return null;
    }

    const label = asSteps
            ? `Schritt ${current} von ${total}`
            : `Fortschritt: ${Math.round(percentage)}%`;

    return (
            <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{width: `${percentage}%`}}/>
                <p className="progress-bar-text">{label}</p>
            </div>
    );
};

export default ProgressBar;