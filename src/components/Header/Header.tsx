import Image from "next/image";
import React from "react";
import "./Header.css";

export const Header = (props: {
    area: string
}) => {
    return (
        <>
            <header className={"analysis-header"}>
                <Image
                    src="/images/wilma/multitask.png"
                    alt="wilma multitask"
                    height={100}
                    width={100}
                />
                <a>Wesentlichkeitsanalyse mit Wilma &gt;&gt; {props.area}</a>
            </header>
        </>
    )
}