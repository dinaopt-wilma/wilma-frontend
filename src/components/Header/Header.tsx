import Image from "next/image";
import React from "react";
import "./Header.css";
import Link from "next/link";

export const Header = (props: {
    area: string
}) => {
    return (
        <>
            <header className="analysis-header flex justify-between items-center">
                <Link href={"/"}>
                    <Image
                        src="/images/wilma/multitask.png"
                        alt="wilma multitask"
                        height={120}
                        width={120}
                        style={{padding: "5px"}}
                    />
                </Link>
                <span>Wesentlichkeitsanalyse mit Wilma &gt;&gt; {props.area}</span>

                <Image src={"/images/Logo_DiNaOpt4KMU_RGB.png"} style={{marginRight: "40px", marginLeft: "auto"}} alt={""} width={256} height={50} />
            </header>
        </>
    )
}