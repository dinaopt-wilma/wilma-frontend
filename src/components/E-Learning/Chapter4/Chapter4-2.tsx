import "@/components/E-Learning/Chapter4/Chapter4-2.css"
import {useColors} from "@/providers/ColorProvider";
import React, {useMemo} from "react";
import Plot from "@/components/Plot";
import Image from "next/image";

export default function Chapter4_2() {

    const {red, green, blue, gray} = useColors();

    const traces = useMemo(() => [
        {
            x: [1.5, 4.1],
            y: [2.5, 1.2],
            marker: {color: green},
            type: "scatter" as const,
            mode: "markers" as const,
            text: ["(E4) Biologische Vielfalt und Ökosysteme", "(E5) Kreislaufwirtschaft"],
            hovertemplate: "<b>%{text}</b><br>Inside-Out: %{x}<br>Outside-In: %{y}<extra></extra>",
            name: "Environment"
        },
        {
            x: [3.2],
            y: [4.5],
            marker: {color: blue},
            type: "scatter" as const,
            mode: "markers" as const,
            text: ["(S1) Arbeitskräfte des Unternehmens"],
            hovertemplate: "<b>%{text}</b><br>Inside-Out: %{x}<br>Outside-In: %{y}<extra></extra>",
            name: "Social"
        },
        {
            x: [2.8],
            y: [3.8],
            marker: {color: red},
            type: "scatter" as const,
            mode: "markers" as const,
            text: ["(G1) Unternehmensführung"],
            hovertemplate: "<b>%{text}</b><br>Inside-Out: %{x}<br>Outside-In: %{y}<extra></extra>",
            name: "Governance"
        }
    ], [red, green, blue]);

    const layout = useMemo(
            () => ({
                title: "Wesentlichkeitsmatrix",
                titlefont: {size: 24},
                autosize: true,
                xaxis: {
                    range: [-0.3, 5.3],
                    dtick: 0.5,
                },
                yaxis: {
                    range: [-0.3, 5.3],
                    dtick: 0.5,
                },
                shapes: [
                    {
                        type: "line",
                        x0: 3,
                        x1: 3,
                        y0: 0,
                        y1: 3,
                        line: {color: gray, dash: "dot", width: 2},
                    },
                    {
                        type: "line",
                        y0: 3,
                        y1: 3,
                        x0: 0,
                        x1: 3,
                        line: {color: gray, dash: "dot", width: 2},
                    },
                ],
                margin: {l: 140, r: 50, t: 50, b: 130},
                showlegend: false,
            }),
            [gray]
    );


    return (
            <div className="e-learning-chapter-container">
                <div className="chapter4-2-plot-wrapper">
                    <Plot
                            data={traces}
                            layout={layout}
                    />
                    <div className="chapter4-2-yaxis-wrapper">
                        <div className="chapter4-2-yaxis-inner">
                            <Image
                                    src="/images/e-learning/outside-in.svg"
                                    alt="outside-in"
                                    width={200}
                                    height={200}
                            />
                            <span>Outside-In (Finanzielle Wesentlichkeit)</span>
                        </div>
                    </div>
                    <div className="chapter4-2-xaxis-wrapper">
                        <Image
                                src="/images/e-learning/inside-out.svg"
                                alt="inside-out"
                                width={200}
                                height={200}
                        />
                        <span>Inside-Out (Auswirkungen auf Umwelt und Gesellschaft)</span>
                    </div>
                </div>
            </div>
    );
}
