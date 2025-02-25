import Link from 'next/link';
import Image from "next/image";
import React from "react";

interface SchrittProps {
    currentStep: number;
}

export default function StepError({ currentStep }: SchrittProps) {
    let stepLink;

    switch (currentStep) {
        case 1:
            stepLink = (
                    <Link href="/topics" className="text-blue-500 hover:underline">
                        Gehe zu Schritt 1
                    </Link>
            );
            break;
        case 2:
            stepLink = (
                    <Link href="/iros" className="text-blue-500 hover:underline">
                        Gehe zu Schritt 2
                    </Link>
            );
            break;
        case 3:
            stepLink = (
                    <Link href="/rating" className="text-blue-500 hover:underline">
                        Gehe zu Schritt 3
                    </Link>
            );
            break;
        case 4:
            stepLink = (
                    <Link href="/matrix" className="text-blue-500 hover:underline">
                        Gehe zu Schritt 4
                    </Link>
            );
            break;
        case 5:
            stepLink = (
                    <Link href="/kpis" className="text-blue-500 hover:underline">
                        Gehe zu Schritt 5
                    </Link>
            );
            break;
        case 6:
            stepLink = (
                    <Link href="/summary" className="text-blue-500 hover:underline">
                        Gehe zu Schritt 6
                    </Link>
            );
            break;
    }

    return (
            <div className="flex flex-col items-center justify-center">
                <Image
                        src={"/images/wilma/multitask.png"}
                        alt={"Wilma thumbs up"}
                        width={250}
                        height={250}
                />
                <p className="mb-4">Es wurden noch nicht alle vorangeganenen Schritte bearbeitet.</p>
                {stepLink}
            </div>
    );
}
