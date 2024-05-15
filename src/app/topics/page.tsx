'use client'
import TopicContainer from "@/components/TopicChoice/TopicContainer";
import Image from "next/image";
import React from "react";

export default function Topics() {
    return (
        <>
            <header className={"analysis-header"}>
                <Image
                    src="/images/wilma/multitask.png"
                    alt="wilma multitask"
                    height={100}
                    width={100}/>
                <a>Wesentlichkeitsanalyse mit Wilma &gt;&gt; Nachhaltigkeitsthemen</a>
            </header>
            <TopicContainer/>
        </>
    )
}