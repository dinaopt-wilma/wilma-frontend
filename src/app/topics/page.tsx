'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import React from "react";
import {Header} from "@/components/Header/Header";

export default function Topics() {
    return (
        <>
            <Header area={"Wesentlichkeitsthemen"}/>
            <TopicContainer/>
        </>
    )
}