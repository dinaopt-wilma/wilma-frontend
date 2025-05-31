'use client'
import Image from "next/image";
import React from "react";
import "./Header.css";
import Link from "next/link";
import {logout} from "@/auth/keycloak";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {Help} from "@/components/Help/Help";

export const Header = (props: {
    area: string,
    step: number,
    setShowLex?: (show: boolean) => void,
    helpText?: string,
}) => {

    return (
            <>
                <header className="analysis-header flex justify-between items-center">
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

                    <ProgressBar asSteps={true} current={props.step} total={5}/>
                    <span>{props.area}</span>
                    {
                            props.helpText && (
                                    <Help message={props.helpText}/>
                            )
                    }

                    <div className={"grow"}/>

                    {
                        props.setShowLex ?
                                // @ts-ignore
                                <button className={"m-5"} onClick={() => props.setShowLex(true)}>
                                    Wortsuche
                                </button> : null
                    }

                    <button className={"m-5"}>
                        <Link href={"/wiki"}>Wiki</Link>
                    </button>

                    <button className={"m-5"}>
                        <Link href={"/wilma"}>Über Wilma</Link>
                    </button>

                    <button
                            className={"m-5"}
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