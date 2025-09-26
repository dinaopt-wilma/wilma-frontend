'use client'
import Image from "next/image";
import Link from "next/link";
import {Footer} from "@/components/Footer/Footer.js";
import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import React, {useEffect, useState} from "react";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import {faLock} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import "@/app/homeScreen.css";

export default function Home() {
    const [currentTotalProgress, setCurrentTotalProgress] = useState(0);
    const [totalTotalProgress, setTotalTotalProgress] = useState(0);

    useEffect(() => {
        getProgress("total", keycloak.token ?? '').then((progress) => {
            setCurrentTotalProgress(progress.current);
            setTotalTotalProgress(progress.total);
        });
    }, []);

    const isDev = process.env.NEXT_PUBLIC_ISDEV === 'true';

    const steps = [
        {
            id: 1,
            route: "/topics",
            text: <>Schritt 1:<br/>Identifikation der wesentlichen Themen</>,
        },
        {
            id: 2,
            route: "/iros",
            text: <>Schritt 2:<br/>Formulierung von IROs</>,
        },
        {
            id: 3,
            route: "/rating",
            text: <>Schritt 3:<br/>Bewertung von IROs</>,
        },
        {
            id: 4,
            route: "/matrix",
            text: <>Schritt 4:<br/>Anzeigen der Wesentlichkeitsmatrix</>,
        }
    ];

    return (
            <main className="main">
                <SimpleHeader/>
                <div className="home-screen">
                    <Image
                            src={"/images/wilma/multitask.png"}
                            alt={"Wilma thumbs up"}
                            width={250}
                            height={250}
                    />
                    <h1>Hallo!</h1> <br/>
                    <h2>Was möchten Sie heute tun?</h2>

                    <div className="progress-bar">
                        <ProgressBar current={currentTotalProgress} total={totalTotalProgress} asSteps={true}/>
                    </div>

                    <div>
                        <h3>
                            Vorbereitungen für die Wesentlichkeitsanalyse
                        </h3>
                        <div className="box">
                            <div className="step-container">
                                <div className="column-third">
                                    <Link href={"/companyprofile"}>
                                        <button>
                                            <span>Beschreibung<br/>Unternehmensprofil</span>
                                        </button>
                                    </Link>
                                </div>
                                <div className="column-third">
                                    <Link href={"/workgroup"}>
                                        <button>
                                            <span>Festlegung Kernteam</span>
                                        </button>
                                    </Link>
                                </div>
                                <div className="column-third">
                                    <Link href={"/stakeholder"}>
                                        <button>
                                            <span>Identifikation Stakeholder</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <h3>
                            Durchführung einer doppelten Wesentlichkeitsanalyse
                        </h3>
                        <div className="box">
                            <div className="home-screen-grid">
                                {steps.map((step) => (
                                        <Link
                                                key={step.id}
                                                href={
                                                    isDev || step.id === 6 || step.id <= currentTotalProgress
                                                            ? step.route
                                                            : "#"
                                                }
                                        >
                                            <button
                                                    className={` ${
                                                            !isDev && step.id > currentTotalProgress
                                                                    ? "blocked"
                                                                    : ""
                                                    }`}
                                                    title={
                                                        !isDev && step.id > currentTotalProgress
                                                                ? "Bitte bearbeiten Sie zuerst die vorherigen Schritte."
                                                                : ""
                                                    }
                                            >
                                        <span
                                                style={{opacity: !isDev && step.id > currentTotalProgress ? 0.5 : 1}}
                                        >
                                            {step.text}
                                        </span>
                                                {!isDev &&
                                                        step.id > currentTotalProgress && (
                                                                <FontAwesomeIcon
                                                                        className={"absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-100"}
                                                                        icon={faLock}/>)}
                                            </button>
                                        </Link>
                                ))}
                            </div>
                            <Link href={"/summary"}>
                                <button style={{marginTop: '1.5rem'}}>
                                    <span>Schritt 5: <br/> Zusammenfassung und Dokumentation</span>
                                </button>
                            </Link>
                        </div>

                        <h3>
                            Nachhaltigkeitssteuerung auf Basis der doppelten Wesentlichkeitsanalyse
                        </h3>
                        <div className="box">
                            <div className="step-container">
                                <div className="column-third">
                                    <button>
                                        <span>Coming soon</span>
                                    </button>
                                </div>
                                <div className="column-third">
                                    <button>
                                        <span>Coming soon</span>
                                    </button>
                                </div>
                                <div className="column-third">
                                    <button>
                                        <span>Comming Soon</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer/>
            </main>
    );
}
