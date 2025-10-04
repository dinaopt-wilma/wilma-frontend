'use client'

import Image from "next/image";
import React from "react";
import "./Header.css";
import Link from "next/link";
import {logout} from "@/auth/keycloak";
import {Help} from "@/components/Help/Help";

export const Header = (props: {
    area: string,
    step?: number,
    setShowLex?: (show: boolean) => void,
    helpText?: string | React.ReactElement,
    setTutorial?: (show: boolean) => void,
}) => {

    return (
            <>
                <header className={"analysis-header"}>
                    <Link href={"/"}>
                        <Image
                                src="/images/wilma/multitask.png"
                                alt="wilma multitask"
                                height={120}
                                width={120}
                                style={{padding: "5px"}}
                                title="Zurück zur Startseite"
                        />
                    </Link>

                    {
                            props.step !== undefined && props.step !== 0 && (
                                    <b className={"ml-5"}>Schritt {props.step} von 5:</b>
                            )
                    }
                    {
                            props.step === 0 && (
                                    <b className={"ml-5"}>Vorbereitung:</b>
                            )
                    }
                    <span>{props.area}</span>
                    {
                            props.helpText && (
                                    <Help message={props.helpText}/>
                            )
                    }

                    <div className={"grow"}/>

                    {
                            props.setTutorial && (
                                    // @ts-ignore
                                    <button onClick={() => props.setTutorial(true)}>
                                        Tutorial
                                    </button>
                            )
                    }

                    {
                            props.setShowLex && (
                                    // @ts-ignore
                                    <button onClick={() => props.setShowLex(true)}>
                                        Wortsuche
                                    </button>
                            )
                    }

                    <button>
                        <Link href={"/wiki"}>Anleitung</Link>
                    </button>

                    <button>
                        <Link href={"/wilma"}>Über Wilma</Link>
                    </button>

                    <button
                            onClick={() => {
                                logout();
                            }}
                    >
                        Logout
                    </button>
                </header>
            </>
    )
}