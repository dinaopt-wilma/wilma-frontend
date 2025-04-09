'use client'

import NavButtons from "@/components/NavButtons/NavButtons";
import React, {useEffect, useState} from "react";
import {fetchReportData, requestReportGeneration} from "@/api/report";
import {keycloak} from "@/auth/keycloak";

export default function Summary() {
    const [generated, setGenerated] = useState<boolean>(false);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        requestGeneration().then(() => setGenerated(true))
    })

    async function requestGeneration() {
        const result = await requestReportGeneration(keycloak.token ?? '');

        if (result !== 200) {
            setError(true);
        }
    }

    async function getReport(format: string) {
        try {
            const result = await fetchReportData(format, keycloak.token ?? '');

            if (!result.success || !result.data) {
                return;
            }

            const {base64, contentType, filename} = result.data;

            const byteCharacters = atob(base64);
            const byteArrays = [];

            for (let offset = 0; offset < byteCharacters.length; offset += 512) {
                const slice = byteCharacters.slice(offset, offset + 512);

                const byteNumbers = new Array(slice.length);
                for (let i = 0; i < slice.length; i++) {
                    byteNumbers[i] = slice.charCodeAt(i);
                }

                const byteArray = new Uint8Array(byteNumbers);
                byteArrays.push(byteArray);
            }

            const blob = new Blob(byteArrays, {type: contentType});

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.download = filename;

            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading report: ', error);
        }
    }


    return (
            <div className={"flex flex-col w-full h-full"}>
                <div className={"flex grow items-center justify-center"}>
                    {
                            !generated && (

                                    <div className={"text-center"}>
                                        Dokumentation wird generiert...
                                    </div>
                            )
                    }

                    {
                            error && (
                                    <div className={"text-center"}>
                                        Fehler beim generieren der Dokumentation.
                                    </div>
                            )
                    }

                    {
                            generated && !error && (
                                    <div className={"text-center flex flex-col mb-10"}>
                                        Die Dokumentation steht zum Download bereit.

                                        <div className={"flex flex-row justify-center mt-5"}>
                                            <button
                                                    className={"w-[100px] ma-2"}
                                                    onClick={async () => {
                                                        await getReport("docx");
                                                    }}
                                            >
                                                .docx
                                            </button>
                                            <button
                                                    className={"w-[100px] ma-2"}
                                                    onClick={async () => {
                                                        await getReport("tex");
                                                    }}
                                            >
                                                .tex
                                            </button>
                                            <button
                                                    className={"w-[100px] ma-2"}
                                                    onClick={async () => {
                                                        await getReport("md");
                                                    }}
                                            >
                                                .md
                                            </button>
                                        </div>
                                    </div>
                            )
                    }
                </div>
                <div className={"mt-5"}>
                    <NavButtons currProg={0} totalProg={1} prevUrl={"/kpis"} nextUrl={"/"}/>
                </div>
            </div>
    )
}