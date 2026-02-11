"use client"
import React, { useEffect, useRef, useState } from "react";
import "@/components/Roadmap/Roadmap.css";

type RoadmapSteps = {
    title: string;
    description: string;
    inWilma: boolean;
}

const steps: RoadmapSteps[] = [
    {
        title: "Vorbereitungen",
        description: "In dieser Phase wird u.a. das Projektteam zusammengestellt, Zuständigkeiten festgelegt und die" +
            "organisatorischen Grundlagen für die Nachhaltigkeitsberichterstattung geschaffen.",
        inWilma: true
    },
    {
        title: "Bestandsaufnahme",
        description: "Diese Phase dient der Erfassung bestehender Aktivitäten, Daten, Prozesse und Systeme mit " +
            "Nachhaltigkeitsbezug sowie der Identifikation erster Lücken und Verbesserungspotenziale.",
        inWilma: false
    },
    {
        title: "Stakeholder",
        description: "Hier werden die relevanten internen und externen Anspruchsgruppen identifiziert, analysiert " +
            "und über das geplante Vorgehen informiert bzw. aktiv mit einbezogen.",
        inWilma: true
    },
    {
        title: "Wesentlichkeitsanalyse",
        description: "In dieser Phase wird mit WILMA die doppelte Wesentlichkeitsanalyse durchgeführt, um die " +
            "wesentlichen Nachhaltigkeitsthemen des Unternehmens zu ermitteln, zu bewerten und zu priorisieren.",
        inWilma: true
    },
    {
        title: "Strategie",
        description: "Auf Basis der Analyseergebnisse werden strategische ESG-Ziele und Maßnahmen abgeleitet, " +
            "zeitlich geplant und in bestehende Prozesse und Entscheidungsabläufe integriert.",
        inWilma: true
    },
    {
        title: "Datensammlung (KPIs)",
        description: "Hier werden die für die Berichterstattung relevanten Kennzahlen identifiziert und erhoben. " +
            "Die Durchführung von GAP-Analysen ist hierbei sinnvoll. Mit diesen Kennzahlen können Fortschritte gemessen werden",
        inWilma: false
    },
    {
        title: "Berichtserstellung",
        description: "In dieser Phase wird der Nachhaltigkeitsbericht erstellt und gegebenenfalls einer externen Prüfung unterzogen.",
        inWilma: false
    },
    {
        title: "Veröffentlichung",
        description: "Um Transparenz zu schaffen, werden die Ergebnisse und der Bericht an Stakeholder kommuniziert und der Öffentlichkeit zugänglich gemacht.",
        inWilma: false
    },
    {
        title: "Weiterentwicklung",
        description: "Diese Phase dient der kontinuierlichen Bewertung und Verbesserung (Fortschrittsberichte) der " +
            "Nachhaltigkeitsleistung sowie der Weiterentwicklung der Strategie. Auch Schulungen, Prozessanpassungen, " +
            "Monitoring, strategische Verankerung in Strukturen und Prozesse, Kommunikation etc. sind hier zu nennen.",
        inWilma: false
    }
];

export default function Roadmap() {
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [svgPaths, setSvgPaths] = useState<string[]>([]);

    useEffect(() => {
        const calculatePaths = () => {
            if (!containerRef.current) return;

            const paths: string[] = [];
            const containerRect = containerRef.current.getBoundingClientRect();

            steps.forEach((_, index) => {
                if (index === steps.length - 1) return;

                const currentEl = itemRefs.current[index];
                const nextEl = itemRefs.current[index + 1];

                if (!currentEl || !nextEl) return;

                const currentRect = currentEl.getBoundingClientRect();
                const nextRect = nextEl.getBoundingClientRect();

                const currentRel = {
                    top: currentRect.top - containerRect.top,
                    left: currentRect.left - containerRect.left,
                    width: currentRect.width,
                    height: currentRect.height,
                    right: (currentRect.left - containerRect.left) + currentRect.width,
                    bottom: (currentRect.top - containerRect.top) + currentRect.height,
                    centerX: (currentRect.left - containerRect.left) + currentRect.width / 2,
                    centerY: (currentRect.top - containerRect.top) + currentRect.height / 2,
                };

                const nextRel = {
                    top: nextRect.top - containerRect.top,
                    left: nextRect.left - containerRect.left,
                    width: nextRect.width,
                    height: nextRect.height,
                    right: (nextRect.left - containerRect.left) + nextRect.width,
                    bottom: (nextRect.top - containerRect.top) + nextRect.height,
                    centerX: (nextRect.left - containerRect.left) + nextRect.width / 2,
                    centerY: (nextRect.top - containerRect.top) + nextRect.height / 2,
                };

                const isSameRow = Math.abs(currentRel.top - nextRel.top) < currentRel.height;

                if (isSameRow) {
                    const midX = (currentRel.right + nextRel.left) / 2;
                    paths.push(`
                        M ${currentRel.right} ${currentRel.centerY} 
                        H ${midX} 
                        V ${nextRel.centerY} 
                        H ${nextRel.left}
                    `);
                } else {
                    const isSameColumn = Math.abs(currentRel.centerX - nextRel.centerX) < currentRel.width;

                    if (isSameColumn) {
                        paths.push(`M ${currentRel.centerX} ${currentRel.bottom} L ${nextRel.centerX} ${nextRel.top}`);
                    } else {
                        const extendGap = 30;
                        const entryGap = 30;
                        const verticalMid = (currentRel.bottom + nextRel.top) / 2;

                        paths.push(`
                            M ${currentRel.right} ${currentRel.centerY} 
                            H ${currentRel.right + extendGap} 
                            V ${verticalMid} 
                            H ${nextRel.left - entryGap} 
                            V ${nextRel.centerY} 
                            H ${nextRel.left}
                        `);
                    }
                }
            });

            setSvgPaths(paths);
        };

        calculatePaths();

        window.addEventListener("resize", calculatePaths);

        const resizeObserver = new ResizeObserver(() => {
            calculatePaths();
        });

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => {
            window.removeEventListener("resize", calculatePaths);
            resizeObserver.disconnect();
        };
    }, []);

    return (
        <div className="roadmap-container">
            <div className="roadmap-grid-container" ref={containerRef}>
                <svg className="roadmap-svg-container">
                    {svgPaths.map((d, i) => (
                        <path key={i} d={d} className="roadmap-connector-path" />
                    ))}
                </svg>

                {steps.map((step, index) => (
                    <div
                        key={index}
                        className="roadmap-step-wrapper"
                    >
                        <RoadmapStep
                            ref={(el) => {
                                itemRefs.current[index] = el;
                            }}
                            step={step}
                            index={index}
                            showLogo={step.inWilma}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

interface RoadmapStepProps {
    step: RoadmapSteps;
    index: number;
    showLogo?: boolean;
    ref?: React.Ref<HTMLDivElement>;
}

function RoadmapStep({ step, index, showLogo, ref }: RoadmapStepProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);
    const contentRef = useRef<HTMLParagraphElement>(null);

    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };

    useEffect(() => {
        const checkOverflow = () => {
            if (contentRef.current) {
                const element = contentRef.current;
                const overflowing = element.scrollHeight > element.clientHeight;
                setIsOverflowing(overflowing);
            }
        };

        checkOverflow();
        window.addEventListener("resize", checkOverflow);
        const timeout = setTimeout(checkOverflow, 50);

        return () => {
            window.removeEventListener("resize", checkOverflow);
            clearTimeout(timeout);
        };
    }, [step.description]);

    return (
        <div className="roadmap-step-card" ref={ref}>
            {showLogo && (
                <img
                    src="/images/wilma/multitask.png"
                    alt="Multitask"
                    className="roadmap-step-logo"
                />
            )}
            <div className="roadmap-phase-badge">Phase {index + 1}</div>
            <h3 className="roadmap-step-title">{step.title}</h3>
            <p
                ref={contentRef}
                className={`roadmap-step-description ${isExpanded ? "roadmap-step-description-expanded" : "roadmap-step-description-collapsed"}`}
            >
                {step.description}
            </p>
            {(isOverflowing || isExpanded) && (
                <button className="roadmap-read-more-button" onClick={toggleExpanded}>
                    {isExpanded ? "weniger anzeigen" : "weiterlesen"}
                </button>
            )}
        </div>
    );
}