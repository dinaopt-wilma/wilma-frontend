'use client'
import {Header} from "@/components/Header/Header";
import {Rating} from "@/components/Rating/Rating"
import React, {useState} from "react";
import LexChat from "@/components/LexChat/LexChat";


export default function RatingPage() {
    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);
    let [showLex, setShowLex] = useState<boolean>(false);

    return (
            <div>
                <LexChat enabled={showLex} setShowLex={setShowLex}/>
                <Header
                        area={"Schritt 3: Bewertung von IROs"}
                        currentProgress={currentProgress}
                        setShowLex={setShowLex}
                />
                <Rating currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                        totalProgress={totalProgress} setTotalProgress={setTotalProgress}/>
            </div>
    )
}