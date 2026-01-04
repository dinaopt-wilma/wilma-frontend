'use client'
import Image from "next/image";
import Link from "next/link";
import {Footer} from "@/components/Footer/Footer";
import React, {useEffect, useState} from "react";
import "@/app/styles.css";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import {Header} from "@/components/Header/Header";

export default function Home() {
    const [currentProgress, setCurrentProgress] = useState<number>(0);

    useEffect(() => {
        getProgress("total", keycloak.token ?? '').then((r) => {
            setCurrentProgress(r.current - 1);
        });
    }, []);

    const steps = [
        {
            id: 1,
            route: "/topics",
            text: <>Identifikation der wesentlichen Themen</>,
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

    return (
            <main className="main">
                <Header simple hideWilma/>
                <div className="home-screen">
                    <div className={"wilma-wrapper"}>
                        <Image
                                src={"/images/wilma/multitask.png"}
                                alt={"Wilma thumbs up"}
                                width={250}
                                height={250}
                                style={{marginRight: "15px"}}
                        />
                        <h1>Hallo!</h1> <br/>
                        <span>Was möchten Sie heute tun?</span>
                    </div>

                    <div className={"step-list"}>
                        <h3>
                            1. Vorbereitungsphase (optional)
                        </h3>
                        <div className={"steps"}>
                            <div className="step-container">
                                <div>
                                    <Link href={"/companyprofile"}>
                                        <button>
                                            <span>Beschreibung Unternehmensprofil</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/workgroup"}>
                                        <button>
                                            <span>Benennung Kernteam</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/stakeholder"}>
                                        <button>
                                            <span>Identifikation Stakeholder</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/communicationplan"}>
                                        <button>
                                            <span>Festlegung grober <br/> Zeit- und Kommunikationsplan</span>
                                        </button>
                                    </Link>
                                </div>
                                <div>
                                    <Link href={"/businessanalysis"}>
                                        <button>
                                            <span>Betrachtung Unternehmens- und Umfeldanalyse</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <h3>
                            2. Wesentlichkeitsanalyse ({currentProgress} von 4 abgeschlossen)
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
                                        <span>Zusammenfassung und Dokumentation</span>
                                    </button>
                                </Link>
                            </div>
                        </div>

                        <h3>3. Nachhaltigkeitssteuerung (optional)</h3>
                        <div className={"step-container"}>

                            <div>
                                <Link href={"/results"}>
                                    <button>
                                        <span>Ergebnisse und Best Practices</span>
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
