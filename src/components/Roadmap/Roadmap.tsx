"use client"
import React, {useEffect, useRef, useState} from "react";
import "@/components/Roadmap/Roadmap.css";
import {RoadmapStep, roadmapSteps} from "@/components/Roadmap/RoadmapData";
import Image from "next/image";


export default function Roadmap() {
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [svgPaths, setSvgPaths] = useState<string[]>([]);

    useEffect(() => {
        const calculatePaths = () => {
            if (!containerRef.current) return;

            const paths: string[] = [];
            const containerRect = containerRef.current.getBoundingClientRect();

            roadmapSteps.forEach((_, index) => {
                if (index === roadmapSteps.length - 1) return;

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
                                <path key={i} d={d} className="roadmap-connector-path"/>
                        ))}
                    </svg>

                    {roadmapSteps.map((step, index) => (
                            <div
                                    key={index}
                                    className="roadmap-step-wrapper"
                            >
                                <RoadmapStepCard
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
    step: RoadmapStep;
    index: number;
    showLogo?: boolean;
    ref?: React.Ref<HTMLDivElement>;
}

function RoadmapStepCard({step, index, showLogo, ref}: RoadmapStepProps) {
    return (
            <div className="roadmap-step-card" ref={ref}>
                {showLogo && (
                        <Image
                                src="/images/wilma/multitask.png"
                                alt="Multitask"
                                width={60}
                                height={60}
                                className="roadmap-step-logo"
                        />
                )}
                <div className="roadmap-phase-badge">Phase {index + 1}</div>
                <h3 className="roadmap-step-title">{step.title}</h3>
                <p className="roadmap-step-description">
                    {step.description}
                </p>
            </div>
    );
}