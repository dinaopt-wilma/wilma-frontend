'use client'

import Image from "next/image";
import React from "react";
import "./Header.css";
import Link from "next/link";
import {logout} from "@/auth/keycloak";
import {Help} from "@/components/Help/Help";

export const Header = (props: {
    area?: string,
    step?: number,
    setShowLex?: (show: boolean) => void,
    helpText?: string | React.ReactElement<any>,
    setTutorial?: (show: boolean) => void,
    simple?: boolean,
    hideWilma?: boolean,
}) => {

    const whichModule = () => {
        if (props.step !== undefined) {
            if (props.step === 0) {
                return <b className={"step-info"}>Vorbereitung:</b>;
            }

            if (props.step >= 1 && props.step <= 5) {
                return <b className={"step-info"}>Schritt {props.step} von 5:</b>;
            }

            if (props.step > 5) {
                return <b className={"step-info"}>Nachhaltigkeitssteuerung:</b>;
            }
        }
    }

    return (
            <header className={`analysis-header ${props.simple ? "simple-header" : ""}`}>
                {
                        !props.hideWilma && (
                                <Link href={"/"}>
                                    <Image
                                            src="/images/wilma/multitask.png"
                                            alt="wilma multitask"
                                            height={120}
                                            width={120}
                                            title="Zurück zur Startseite"
                                    />
                                </Link>
                        )
                }
                {
                    props.simple ? <div className={"flex-spacer"}/> :
                            (
                                    <>
                                        {whichModule()}

                                        <span>{props.area}</span>
                                        {
                                                props.helpText && (
                                                        <Help message={props.helpText}/>
                                                )
                                        }
                                        <div className="flex-spacer"/>
                                        {
                                                props.setTutorial && (
                                                        // @ts-ignore
                                                        (<button onClick={() => props.setTutorial(true)}>Tutorial
                                                        </button>)
                                                )
                                        }
                                        {
                                                props.setShowLex && (
                                                        // @ts-ignore
                                                        (<button onClick={() => props.setShowLex(true)}>Wortsuche
                                                        </button>)
                                                )
                                        }
                                    </>
                            )
                }
                {
                        props.simple && (
                                <Link href={"/documentation"}>
                                    <button>Dokumentation</button>
                                </Link>
                        )
                }
                <Link href={"/wiki"}>
                    <button>Anleitung</button>
                </Link>
                <Link href={"/about"}>
                    <button>Über Wilma</button>
                </Link>
                <button
                        onClick={() => {
                            logout();
                        }}
                >
                    Logout
                </button>
            </header>
    );
}