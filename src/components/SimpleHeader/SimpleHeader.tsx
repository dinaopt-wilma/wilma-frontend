'use client';
import Link from "next/link";
import {keycloak, logout} from "@/auth/keycloak";
import React, {useEffect, useState} from "react";

export default function SimpleHeader(props: { currentProgress?: number }) {

    return (
            <div className="py-4">
                <header className="container mx-auto flex items-center justify-between gap-4">
                    <Link href={"/"}>
                        <div className="flex items-center">
                            <img src="/images/wilma/multitask.png" alt="Wilma Logo" className="h-16 mr-4" title="Zurück zur Startseite"/>
                            <span className="text-4xl font-bold">Wilma</span>
                        </div>
                    </Link>

                    <div className="flex items-center gap-4">
                        <Link className={"m-5"} href={"/wiki"}>Wiki</Link>
                        <Link className={"m-5"} href={"/wilma"}>Über Wilma</Link>
                        <button
                                className={"m-5"}
                                style={{ color: "var(--clr-primary-dkr)" }}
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
