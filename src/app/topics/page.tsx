import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React from "react";
import {Header} from "@/components/Header/Header";

export default function Topics() {
    return (
        <body className={"overflow-hidden"}>
            <div>
                <Header area={"Schritt 1: Identifikation der wesentlichen Themen"}/>
                <TopicContainer />
            </div>
        </body>
    )
}