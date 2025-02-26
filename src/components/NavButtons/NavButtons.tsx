import Link from "next/link";
import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBackwardStep, faForwardStep, faHouse} from "@fortawesome/free-solid-svg-icons";

interface Props {
    currProg: number;
    totalProg: number;
    prevUrl: string;
    nextUrl: string;
}

export default function NavButtons({currProg, totalProg, prevUrl, nextUrl}: Props){
    return (
            <div className="flex space-x-4 justify-center">
                <Link href={prevUrl}>
                    <button className="font-semibold py-2 px-4 rounded">
                        <FontAwesomeIcon icon={faBackwardStep}/> Vorheriger Schritt
                    </button>
                </Link>
                <Link href={"/"}>
                    <button className="font-semibold py-2 px-4 rounded">
                        <FontAwesomeIcon icon={faHouse}/> Startseite
                    </button>
                </Link>
                {
                    Math.min((currProg / totalProg) * 100, 100) === 100 ?
                            <Link href={nextUrl}>
                                <button className="font-semibold py-2 px-4 rounded">
                                    Nächster Schritt <FontAwesomeIcon icon={faForwardStep}/>
                                </button>
                            </Link>
                            : null
                }

            </div>
    )
}