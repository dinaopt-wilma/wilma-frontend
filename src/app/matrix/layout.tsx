'use client'
import {Header} from "@/components/Header/Header";
import React, {useEffect, useState} from "react";
import LexChat from "@/components/LexChat/LexChat";
import NavButtons from "@/components/NavButtons/NavButtons";
import {getChosenType} from "@/api/topics";
import {keycloak} from "@/auth/keycloak";
import {TopicType} from "@/types/topic";

export default function Matrix_Layout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    const [showLex, setShowLex] = useState<boolean>(false);
    const [isVSME, setIsVSME] = useState<boolean>(false);

    useEffect(() => {
        getChosenType(keycloak.token ?? '').then(r => setIsVSME(r.type !== TopicType.ESRS));
    }, []);

    return (
            <div className="layout-container">
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        step={4}
                        area="Wesentlichkeitsmatrix"
                        setShowLex={setShowLex}
                        helpText={isVSME ?
                                <div>Hinweis: Der VSME gibt keine konkreten Schwellenwerte vor. <br/>
                                    Die Wesentlichkeitsmatrix dient hier aktuell zur Themenpriorisierung. <br/>
                                    Eine Besonderheit im VSME stellt das Falls-zutreffend Prinzip (if-applicable)
                                    dar. <br/>
                                    Hierbei müssen Unternehmen gekennzeichnete, spezifische Datenpunkte nur berichten, <br/>
                                    wenn sie diese für zutreffend halten. <br/>
                                    Das Ergebnis der Wesentlichkeitsanalyse
                                    kann dabei als Entscheidungsbasis dienen. <br/>

                                    Zudem kann das Unternehmen Informationen weglassen, <br/>wenn es sich um die Angabe
                                    von Verschlusssachen oder sensiblen Informationen handelt.
                                </div>
                                :
                                <div> Wenn ein Unternehmen entscheidet, dass der Klimawandel (ESRS E1) nicht wesentlich
                                    ist, <br/>muss dies ausführlich begründet werden.</div>
                        }
                />
                <div className={"layout-children-container"}>
                    {children}
                    <NavButtons prevUrl={"/rating"} nextUrl={"/summary"}/>
                </div>
            </div>
    )
}