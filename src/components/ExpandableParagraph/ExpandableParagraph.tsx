"use client";

import React, {useState, useRef, useEffect, ReactNode} from "react";
import "@/components/ExpandableParagraph/ExpandableParagraph.css";

interface ExpandableParagraphProps {
    children: ReactNode;
}

export default function ExpandableParagraph(props: ExpandableParagraphProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };

    useEffect(() => {
        const checkOverflow = () => {
            if (contentRef.current) {
                const element = contentRef.current;
                if (!isExpanded) {
                    setIsOverflowing(element.scrollHeight > element.clientHeight);
                }
            }
        };

        checkOverflow();
        window.addEventListener("resize", checkOverflow);
        return () => window.removeEventListener("resize", checkOverflow);
    }, [isExpanded, props.children]);

    return (
            <div className="expandable-paragraph-wrapper">
                <div
                        ref={contentRef}
                        className={`expandable-paragraph-content${isExpanded ? "-expanded" : ""}`}
                >
                    {props.children}
                </div>
                {(isOverflowing || isExpanded) && (
                        <button className="expandable-paragraph-button" onClick={toggleExpanded}>
                            {isExpanded ? "weniger anzeigen" : "weiterlesen"}
                        </button>
                )}
            </div>
    );
}