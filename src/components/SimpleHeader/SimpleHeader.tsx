'use client';
import Link from "next/link";
import {logout} from "@/auth/keycloak";
import React from "react";

export default function SimpleHeader(props: { currentProgress?: number, hideWilma?: boolean }) {

    return (
            <div className="py-4">
                <header className="container mx-auto flex items-center justify-between gap-4">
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
                        <button className={"m-5"}>
                            <Link href={"/wiki"}>Anleitung</Link>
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
                    </div>
                </header>
            </div>
    );
}
