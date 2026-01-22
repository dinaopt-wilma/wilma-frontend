'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import NavButtons from "@/components/NavButtons/NavButtons";
import Joyride from "@/components/Joyride";
import {iroJoyride} from "@/app/iros/joyride";

export default function IRO_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    const [showLex, setShowLex] = useState<boolean>(false);
    const [tutorial, setTutorial] = useState(false);

    return (
            <div className="layout-container">
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={2}
                        area={"Formulierung von IROs"}
                        setTutorial={setTutorial}
                        setShowLex={setShowLex}
                        helpText={
                            <div>
                                IROs steht für Impacts (Auswirkungen), Risks (Risiken) und Opportunities (Chancen).<br/>
                                Chancen: Potenzielle positive finanzielle Entwicklungen für das Unternehmen.<br/>
                                Risiken: Potenzielle negative finanzielle Konsequenzen für das Unternehmen.<br/>
                                Auswirkungen: Die positiven oder negativen Effekte des Unternehmens auf externe Faktoren,
                                wie zum Beispiel Umwelt und Gesellschaft.<br/><br/>

                                Im Rahmen der doppelten Wesentlichkeitsanalyse ist es empfehlenswert, <br/>
                                sowohl Chancen und Risiken als auch Auswirkungen zu formulieren. <br/>
                                Die IROs sind in ganzen Sätzen unter Berücksichtigung der nachfolgenden Kriterien zu formulieren: <br/><br/>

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
                <div className="layout-children-container">
                    <Joyride tutorial={tutorial} setTutorial={setTutorial} steps={iroJoyride.steps}/>
                    {children}
                    <NavButtons prevUrl={"/topics"} nextUrl={"/rating"}/>
                </div>
            </div>
    )
}