'use client'
import Image from "next/image";
import Link from "next/link";
import {Footer} from "@/components/Footer/Footer.js";
import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import React, {useEffect, useState} from "react";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";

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
            <main className="flex flex-col h-screen">
                <SimpleHeader/>
                <div className="flex flex-col items-center flex-grow mb-12">
                    <Image
                            src={"/images/wilma/multitask.png"}
                            alt={"Wilma thumbs up"}
                            width={250}
                            height={250}
                    />
                    <h2 className="text-4xl">Hallo!</h2> <br/>
                    <h2 className="text-3xl mb-[2vh]">Was möchten Sie heute tun?</h2>

                    <div className="mb-[5vh]">
                        <ProgressBar current={currentTotalProgress} total={totalTotalProgress} asSteps={true}/>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold mb-4 text-center">Vorbereitungen für die
                            Wesentlichkeitsanalyse</h3>
                        <div className="border border-black mb-6 p-4">
                            <div className="flex flex-col md:flex-row">
                                <div className="md:w-1/3">
                                    <Link className="flex flex-col" href={"/companyprofile"}>
                                        <button className="py-[3vh] h-full w-full transition-colors">
                                            <span>Beschreibung<br/>Unternehmensprofil</span>
                                        </button>
                                    </Link>
                                </div>
                                <div className="md:w-1/3 ">
                                    <Link className="flex flex-col h-full" href={"/workgroup"}>
                                        <button className="py-[3vh] h-full w-full transition-colors">
                                            <span>Festlegung Kernteam</span>
                                        </button>
                                    </Link>
                                </div>
                                <div className="md:w-1/3">
                                    <Link className="flex flex-col h-full" href={"/stakeholder"}>
                                        <button className="py-[3vh] h-full w-full transition-colors">
                                            <span>Identifikation Stakeholder</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold mb-4 text-center">
                            Durchführung einer doppelten Wesentlichkeitsanalyse
                        </h3>
                        <div className="border border-black p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {steps.map((step) => (
                                        <Link
                                                key={step.id}
                                                className="flex flex-col"
                                                href={
                                                    isDev || step.id === 6 || step.id <= currentTotalProgress
                                                            ? step.route
                                                            : "#"
                                                }
                                        >
                                            <button
                                                    className={`pt-[3vh] pb-[3vh] ${
                                                            !isDev && step.id > currentTotalProgress
                                                                    ? "bg-[var(--wilma-lighter-grey)] hover:!bg-[var(--wilma-grey)] cursor-default"
                                                                    : ""
                                                    }`}
                                                    title={
                                                        !isDev && step.id > currentTotalProgress
                                                                ? "Bitte bearbeiten Sie zuerst die vorherigen Schritte."
                                                                : ""
                                                    }
                                            >
                                        <span
                                                className={
                                                    !isDev && step.id > currentTotalProgress
                                                            ? "opacity-50"
                                                            : ""
                                                }
                                        >
                                            {step.text}
                                        </span>
                                                {!isDev &&
                                                        step.id > currentTotalProgress && (
                                                                <img
                                                                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-100"
                                                                        src={"/images/lock.svg"}
                                                                        alt={"Locked"}
                                                                />
                                                        )}
                                            </button>
                                        </Link>
                                ))}
                            </div>
                            <Link className="flex flex-col mt-4" href={"/summary"}>
                                <button className="py-[3vh] hover:bg-gray-100 transition-colors">
                                    <span>Schritt 5: <br/> Zusammenfassung und Dokumentation</span>
                                </button>
                            </Link>
                        </div>

                        <h3 className="text-3xl font-bold mb-4 text-center mt-6">
                            Nachhaltigkeitssteuerung auf Basis der doppelten Wesentlichkeitsanalyse
                        </h3>
                        <div className="border border-black mb-6 p-4">
                            <div className="flex flex-col md:flex-row">
                                <div className="md:w-1/3">
                                    <button className="py-[3vh] h-full w-full transition-colors">
                                        <span>Coming soon</span>
                                    </button>
                                </div>
                                <div className="md:w-1/3 ">
                                    <button className="py-[3vh] h-full w-full transition-colors">
                                        <span>Coming soon</span>
                                    </button>
                                </div>
                                <div className="md:w-1/3">
                                    <button className="py-[3vh] h-full w-full transition-colors">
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
