import {Header} from "@/components/Header/Header";
import React from "react";
import {Rating} from "@/components/Rating/Rating"


export default function RatingPage() {
    return (
        <div className={"mb-28"}>
            <Header area={"Themenbewertung"}/>
            <Rating />
        </div>
    )
}