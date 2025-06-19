'use client'
import {Rating} from "@/components/Rating/Rating"
import React, {useState} from "react";

export default function RatingPage() {
    let [currentProgress, setCurrentProgress] = useState<number>(0);
    let [totalProgress, setTotalProgress] = useState<number>(0);

    return (
            <Rating
                    currentProgress={currentProgress}
                    setCurrentProgress={setCurrentProgress}
                    totalProgress={totalProgress}
                    setTotalProgress={setTotalProgress}
            />
    )
}