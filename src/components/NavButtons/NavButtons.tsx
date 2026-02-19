import Link from "next/link";
import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBackwardStep, faForwardStep} from "@fortawesome/free-solid-svg-icons";

interface Props {
    prevUrl: string;
    nextUrl: string;
    disablePrevious?: boolean;
}

export default function NavButtons({prevUrl, nextUrl, disablePrevious}: Props) {
    return (
            <div className="flex justify-center mb-2">
                {!disablePrevious && (
                        <Link href={prevUrl}>
                            <button className="font-semibold py-2 px-4 rounded w-[200px]">
                                <FontAwesomeIcon icon={faBackwardStep}/> Vorheriger Schritt
                            </button>
                        </Link>
                )}
                <Link href={nextUrl}>
                    <button className="font-semibold py-2 px-4 rounded w-[200px]">
                        Nächster Schritt <FontAwesomeIcon icon={faForwardStep}/>
                    </button>
                </Link>
            </div>
    )
}