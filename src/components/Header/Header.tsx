'use client'
import Image from "next/image";
import React, {useEffect, useState} from "react";
import "./Header.css";
import Link from "next/link";
import {logout} from "@/auth/keycloak";
import {getProgress} from "@/api/progress";
import ProgressBar from "@/components/ProgressBar/ProgressBar";

export const Header = (props: {
    area: string,
    currentProgress?: number
    setShowLex?: (show: boolean) => void
}) => {
    let [currentTotalProgress, setCurrentTotalProgress] = useState(0);
    let [totalTotalProgress, setTotalTotalProgress] = useState(0);

    useEffect(() => {
        getProgress("total").then(r => {
            setCurrentTotalProgress(r.current)
            setTotalTotalProgress(r.total)
        })
    }, [props.currentProgress])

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

                    <div className="mr-10">
                        <ProgressBar current={currentTotalProgress} total={totalTotalProgress} asSteps={true} />
                    </div>

                    {
                        props.setShowLex ?
                                <button className={"m-5"} onClick={() => props.setShowLex?.(true)}>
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