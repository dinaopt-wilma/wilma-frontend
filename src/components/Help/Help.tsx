import React, {useState, useEffect, useRef} from "react";
import {createPortal} from "react-dom";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faInfo} from "@fortawesome/free-solid-svg-icons";
import "./Help.css"

export const Help = ({message}: { message: string | React.ReactElement<any> }) => {
    const [showHelp, setShowHelp] = useState(false);
    const [helpPosition, setHelpPosition] = useState({x: 0, y: 0});
    const [showAbove, setShowAbove] = useState(false);
    const helpBoxRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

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

    useEffect(() => {
        if (showHelp && helpBoxRef.current && buttonRef.current) {
            const helpBox = helpBoxRef.current;
            const helpRect = helpBox.getBoundingClientRect();
            const buttonRect = buttonRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const viewportWidth = window.innerWidth;

            let newX = buttonRect.left + window.scrollX;
            let newY = buttonRect.bottom + window.scrollY + 5;
            let newShowAbove = false;

            if (buttonRect.bottom + helpRect.height + 5 > viewportHeight) {
                if (buttonRect.top > helpRect.height + 5) {
                    newY = buttonRect.top + window.scrollY - helpRect.height - 5;
                    newShowAbove = true;
                }
            }

            if (newX + helpRect.width > viewportWidth) {
                newX = Math.max(10, viewportWidth - helpRect.width - 10);
            }

            setHelpPosition({x: newX, y: newY});
            setShowAbove(newShowAbove);
        }
    }, [showHelp]);

    return (
            <div className={"help-wrapper"}>
                <button
                        ref={buttonRef}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                >
                    <FontAwesomeIcon icon={faInfo}/>
                </button>

                {showHelp &&
                        createPortal(
                                <div
                                        ref={helpBoxRef}
                                        className={`help-box ${showAbove ? 'above' : 'below'}`}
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