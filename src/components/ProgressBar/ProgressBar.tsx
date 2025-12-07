import React from "react";

const ProgressBar: React.FC<progress> = ({current, total, asSteps}) => {
    const percentage = Math.min((current / total) * 100, 100);

    if (isNaN(percentage)) {
        return null;
    }

    if (asSteps) {
        return (
                <div className="min-w-96 min-h-9 bg-gray-300 rounded-full relative overflow-hidden mx-auto shadow-md">
                    <div
                            className="absolute h-full transition-all duration-300"
                            style={{width: `${percentage}%`, background: "var(--wilma-green)"}}
                    ></div>
                    <p className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-800">
                        Schritt {current} von {total}
                    </p>
                </div>
        );
    }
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
