import {useState} from "react";
import {createPortal} from "react-dom";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faInfo} from "@fortawesome/free-solid-svg-icons";
import "./Help.css"

export const Help = ({message}: { message: string }) => {
    const [showHelp, setShowHelp] = useState(false);
    const [helpPosition, setHelpPosition] = useState({x: 0, y: 0});

    const handleMouseEnter = (event: React.MouseEvent) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setHelpPosition({
            x: rect.left + window.scrollX,
            y: rect.bottom + window.scrollY + 5,
        });
        setShowHelp(true);
    };

    const handleMouseLeave = () => {
        setShowHelp(false);
    };

    return (
            <div className={"help-wrapper"}>
                <button onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                    <FontAwesomeIcon icon={faInfo}/>
                </button>

                {showHelp &&
                        createPortal(
                                <div
                                        className="help-box"
                                        style={{
                                            top: helpPosition.y,
                                            left: helpPosition.x,
                                        }}
                                >
                                    {message}
                                </div>,
                                document.body
                        )}
            </div>
    );
};
