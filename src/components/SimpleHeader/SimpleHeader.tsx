'use client';
import Link from "next/link";
import {logout} from "@/auth/keycloak";
import React from "react";
import "./SimpleHeader.css";

export default function SimpleHeader(props: { currentProgress?: number, hideWilma?: boolean }) {

    return (
            <div className="p-4">
                <header className="simple-header">
                    {
                        props.hideWilma === true ?
                                <div className={"grow"}/> :
                                <Link href={"/"}>
                                    <div className="flex items-center">
                                        <img src="/images/wilma/multitask.png" alt="Wilma Logo" className="h-16 mr-4"
                                             title="Zurück zur Startseite"/>
                                        <span className="text-4xl font-bold">Wilma</span>
                                    </div>
                                </Link>
                    }

                    <div className="flex items-center gap-4">
                        <Link href={"/wiki"}>
                            <button className={"m-5"}>
                                Anleitung
                            </button>
                        </Link>
                        <Link href={"/wilma"}>
                            <button className={"m-5"}>
                                Über Wilma
                            </button>
                        </Link>
                        <button
                                className={"m-5"}
                                onClick={() => {
                                    logout();
                                }}
                        >
                            Logout
                        </button>
                    </div>
                </header>
            </div>
    );
}
