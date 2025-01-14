import Image from "next/image";
import Link from "next/link";
import {Footer} from "@/components/Footer/Footer.js";
import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";

export default function Home() {
    return (
            <main className="flex flex-col h-screen">
                <SimpleHeader/>
                <div className="flex flex-col items-center flex-grow mb-5">
                    <Image
                            src={"/images/wilma/multitask.png"}
                            alt={"Wilma thumbs up"}
                            width={250}
                            height={250}
                    />
                    <a className="text-4xl font-bold">Hallo!</a> <br/>
                    <a className="text-3xl font-bold mb-[5vh]">Was möchten Sie heute tun?</a>
                    <div className="border border-black p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Link className="flex flex-col" href="/topics">
                                <button className="pt-[3vh] pb-[3vh]">
                                    Schritt 1:<br/>Identifikation der wesentlichen Themen
                                </button>
                            </Link>
                            <Link className="flex flex-col" href="/iros">
                                <button className="pt-[3vh] pb-[3vh]">
                                    Schritt 2:<br/>Formulierung von IROs
                                </button>
                            </Link>
                            <Link className="flex flex-col" href="/rating">
                                <button className="pt-[3vh] pb-[3vh]">
                                    Schritt 3:<br/>Bewertung von IROs
                                </button>
                            </Link>
                            <Link className="flex flex-col" href="/matrix">
                                <button className="pt-[3vh] pb-[3vh]">
                                    Schritt 4:<br/>Anzeigen der Wesentlichkeitsmatrix
                                </button>
                            </Link>
                            <Link className="flex flex-col" href="/kpis">
                                <button className="pt-[3vh] pb-[3vh]">
                                    Schritt 5:<br/>Zusammenstellung wesentliche Themen und KPIs
                                </button>
                            </Link>
                            <Link className="flex flex-col" href="/summary">
                                <button className="pt-[3vh] pb-[3vh]">
                                    Schritt 6:<br/>Zusammenfassung und Dokumentation
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
                <Footer/>
            </main>

    );
}
