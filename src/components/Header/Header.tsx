'use client'
import Image from "next/image";
import React from "react";
import "./Header.css";
import Link from "next/link";
import {logout} from "@/auth/keycloak";

export const Header = (props: {
    area: string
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
                    />
                </Link>
                <span>Wesentlichkeitsanalyse mit Wilma &gt;&gt; {props.area}</span>

                <div className={"grow"}/>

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