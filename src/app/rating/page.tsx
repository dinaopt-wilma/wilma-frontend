'use client'
import {Rating} from "@/components/Rating/Rating"
import React, {useState} from "react";

export default function RatingPage() {
    let [currentProgress, setCurrentProgress] = useState(0);
    let [totalProgress, setTotalProgress] = useState(0);

    return (
            <div>
                <Rating currentProgress={currentProgress} setCurrentProgress={setCurrentProgress}
                        totalProgress={totalProgress} setTotalProgress={setTotalProgress}/>
            </div>
    )
}