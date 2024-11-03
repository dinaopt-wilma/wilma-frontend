import {Header} from "@/components/Header/Header";
import React from "react";
import {Rating} from "@/components/Rating/Rating"


export default function RatingPage() {
    return (
        <div>
            <Header area={"Themenbewertung"}/>
            <Rating />
        </div>
    )
}