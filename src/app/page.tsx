'use client'
import Image from "next/image";
import Link from "next/link";
import {Footer} from "@/components/Footer/Footer";
import React, {useEffect, useRef, useState} from "react";
import "@/app/styles.css";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import {Header} from "@/components/Header/Header";
import confetti from "canvas-confetti";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faYoutube} from "@fortawesome/free-brands-svg-icons";
import {useApiCall} from "@/hooks/useApiCall";

export default function Home() {
    const [currentProgress, setCurrentProgress] = useState<number>(0);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const prepVideoLink = "https://youtu.be/9XVL56rVsLE";
    const analysisVideoLink = "https://youtu.be/ayVBZ1yPyvE";
    const sustainVideoLink = "https://youtu.be/n6eFvm-MAVE";
    const call = useApiCall();

    useEffect(() => {
        call(() => getProgress("total", keycloak.token ?? ''), 'Fortschritt laden').then((res) => {
            if (res.ok) setCurrentProgress(res.data.current - 1);
        });
    }, [call]);

    const steps = [
        {
            id: 1,
            route: "/topics",
            text: <>Identifikation der relevanten Themen</>,
        },
        {
            id: 2,
            route: "/iros",
            text: <>Formulierung von IROs</>,
        },
        {
            id: 3,
            route: "/rating",
            text: <>Bewertung von IROs</>,
        },
        {
            id: 4,
            route: "/matrix",
            text: <>Anzeigen der Wesentlichkeitsmatrix</>,
        }
    ];

    const isDecember = new Date().getMonth() === 11;

    useEffect(() => {
        if (!isDecember) return;

        const myConfetti = confetti.create(canvasRef.current!, {resize: true});

        const snowfall = setInterval(() => {
            if (document.hidden) return;
            myConfetti({
                particleCount: 60,
                startVelocity: 0,
                spread: 360,
                origin: {x: Math.random(), y: 0},
                colors: ["#ffffff", "#ccecff", "#a0d8ef"],
                ticks: 2000,
                gravity: 0.8,
                scalar: 0.6,
                drift: 0.3,
                shapes: ["circle"],
            });
        }, 100);

        return () => {
            clearInterval(snowfall);
            myConfetti.reset();
        };
    }, []);

    return (
            <main className="main">
                {isDecember && <canvas ref={canvasRef} className={"snow-canvas"}/>}
                <Header simple hideWilma/>
                <div className="home-screen">
                    <div className={"wilma-wrapper"}>
                        <div style={{position: "relative", width: 250, height: 250, marginRight: "15px"}}>
                            <Image
                                    src={"/images/wilma/multitask.png"}
                                    alt={"Wilma Multitask"}
                                    width={250}
                                    height={250}
                            />
                            {isDecember && (
                                    <Image
                                            src={"/images/santa.png"}
                                            alt={"Santa hat"}
                                            width={100}
                                            height={100}
                                            style={{
                                                objectFit: "contain",
                                                position: "absolute",
                                                top: "-9%",
                                                left: "35%",
                                                rotate: "-18deg"
                                            }}
                                    />
                            )}
                        </div>
                        <h1>Hallo!</h1> <br/>
                        <span>Was möchten Sie heute tun?</span>
                    </div>

                    <div className={"step-list"}>
                        <h3 className="step-heading-with-link">
                            <span>1. Vorbereitungsphase (optional)</span>
                            <a
                                    target="_blank"
                                    href={prepVideoLink}
                                    className="video-link"
                            >
                                <FontAwesomeIcon icon={faYoutube}/>
                            </a>
                        </h3>
                        <div className={"steps"}>
                            <div className="step-container">
                                <div>
                                    <Link href={"/company-profile"}>
                                        <button>
                                            <span>Unternehmensprofil</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/workgroup"}>
                                        <button>
                                            <span>Kernteam</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/communication-plan"}>
                                        <button>
                                            <span>Zeit- und Kommunikationsplan</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/stakeholder"}>
                                        <button>
                                            <span>Stakeholder</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/business-analysis"}>
                                        <button>
                                            <span>Unternehmens- und Umfeldanalyse</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <h3 className="step-heading-with-link">
                            <span>2. Wesentlichkeitsanalyse ({currentProgress} von 4
                            abgeschlossen{currentProgress === 4 && "!"}) {currentProgress === 4 && "🎉"}</span>
                            <a
                                    target="_blank"
                                    href={analysisVideoLink}
                                    className="video-link"
                            >
                                <FontAwesomeIcon icon={faYoutube}/>
                            </a>
                        </h3>
                        <div className={"step-container"}>
                            {steps.map((step) => (
                                    <div key={step.id}>
                                        <Link href={step.route}>
                                            <button>
                                        <span>
                                            {step.text}
                                        </span>
                                            </button>
                                        </Link>
                                    </div>
                            ))}

                            <div className={"step-container"}>
                                <Link href={"/summary"}>
                                    <button>
                                        <span>Zusammenfassung</span>
                                    </button>
                                </Link>
                            </div>
                        </div>

                        <h3 className="step-heading-with-link">
                            <span>3. Nachhaltigkeitssteuerung (optional)</span>
                            <a
                                    target="_blank"
                                    href={sustainVideoLink}
                                    className="video-link"
                            >
                                <FontAwesomeIcon icon={faYoutube}/>
                            </a>
                        </h3>
                        <div className={"step-container"}>

                            <div>
                                <Link href={"/results"}>
                                    <button>
                                        <span>Best Practices und Maßnahmenplan</span>
                                    </button>
                                </Link>
                            </div>

                            <div>
                                <Link href={"/strategy"}>
                                    <button>
                                        <span>Nachhaltigkeitsstrategie</span>
                                    </button>
                                </Link>
                            </div>

                            <div>
                                <Link href={"/risk-management"}>
                                    <button>
                                        <span>Risikomanagement</span>
                                    </button>
                                </Link>
                            </div>

                            <div>
                                <Link href={"/management-system"}>
                                    <button>
                                        <span>Verknüpfung mit Managementsystemen</span>
                                    </button>
                                </Link>
                            </div>

                            <div>
                                <Link href={"/further-procedure"}>
                                    <button>
                                        <span>Weiteres Vorgehen</span>
                                    </button>
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>
                <Footer/>
            </main>
    );
}
