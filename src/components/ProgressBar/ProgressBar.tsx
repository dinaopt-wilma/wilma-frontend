import React from "react";

type ProgressBarProps = {
    current: number;
    total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({current, total}) => {
    const percentage = Math.min((current / total) * 100, 100);

    return (
            <div className="min-w-96 min-h-9 bg-gray-300 rounded-full relative overflow-hidden mx-auto shadow-md">
                <div
                        className="absolute h-full transition-all duration-300"
                        style={{width: `${percentage}%`, background: "var(--wilma-green)"}}
                ></div>
                <p className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-800">
                    Fortschritt: {Math.round(percentage)}%
                </p>
            </div>


    );
};

export default ProgressBar;
