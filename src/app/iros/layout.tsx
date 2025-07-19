'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import ProgressGuard from "@/components/ProgressGuard/ProgressGuard";

export default function KPI_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div className={"h-[100vh] flex flex-col"}>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={2}
                        area={"Formulierung von IROs"}
                        setShowLex={setShowLex}
                        helpText={
                            <div>
                                Im Rahmen der doppelten Wesentlichkeitsanalyse ist es empfehlenswert,
                                sowohl Chancen und Risiken als auch Auswirkungen zu formulieren. Die IROs sind in ganzen
                                Sätzen unter Berücksichtigung der nachfolgenden Kriterien zur formulieren: <br/>

                                <ul className="list-disc list-inside">
                                    <li>
                                        Eindeutigkeit: Die Art des IROs sollte klar erkennbar sein.
                                    </li>
                                    <li>
                                        Differenzierbarkeit: Das Thema sollte erkennbar und unterscheidbar sein.
                                    </li>
                                    <li>
                                        Nachvollziehbarkeit: Das IRO sollte verständlich formuliert sein.
                                    </li>
                                    <li>
                                        Bewertbarkeit: Das IRO sollte so konkret und detailliert wie möglich sein.
                                    </li>
                                </ul>
                            </div>
                        }
                />
                <div className={"h-[85vh]"}>
                    <ProgressGuard requiredStep={2}>
                        {children}
                    </ProgressGuard>
                </div>
            </div>
    )
}