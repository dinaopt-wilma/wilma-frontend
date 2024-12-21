'use client'
import {Header} from "@/components/Header/Header";
import {Rating} from "@/components/Rating/Rating"
import {useState} from "react";


export default function RatingPage() {
    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);
    return (
            <div>
                <Header area={"Schritt 3: Bewertung von IROs"} currentProgress={currentProgress}/>
                <Rating currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                        totalProgress={totalProgress} setTotalProgress={setTotalProgress}/>
            </div>
    )
}