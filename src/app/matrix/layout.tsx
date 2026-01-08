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
                                    Die Wesentlichkeitsmatrix dient hier aktuell zur Themenpriorisierung.
                                </div>
                                : undefined
                        }
                />
                <div className={"layout-children-container"}>
                    {children}
                    <NavButtons prevUrl={"/rating"} nextUrl={"/summary"}/>
                </div>
            </div>
    )
}