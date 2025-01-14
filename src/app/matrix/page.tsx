'use client'
import {Header} from "@/components/Header/Header";
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";

export default function MatrixView() {
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        area={"Schritt 4: Anzeigen der Wesentlichkeitsmatrix"}
                        setShowLex={setShowLex}
                />
                <div>
                    Coming at some point.
                </div>
            </>
    )
}