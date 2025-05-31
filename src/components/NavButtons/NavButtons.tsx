import Link from "next/link";
import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBackwardStep, faForwardStep, faHouse} from "@fortawesome/free-solid-svg-icons";

interface Props {
    currProg: number;
    totalProg: number;
    prevUrl: string;
    nextUrl: string;
    disablePrevious? : boolean;
}

export default function NavButtons({currProg, totalProg, prevUrl, nextUrl,disablePrevious}: Props){
    return (
            <div className="flex space-x-4 justify-center">
                {
                    !disablePrevious ? (
                            <Link href={prevUrl}>
                                <button className="font-semibold py-2 px-4 rounded">
                                    <FontAwesomeIcon icon={faBackwardStep}/> Vorheriger Schritt
                                </button>
                            </Link>
                    ) : null
                }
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