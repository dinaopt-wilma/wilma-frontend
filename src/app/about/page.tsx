import { Footer } from "@/components/Footer/Footer";
import Link from "next/link";

export default function About() {
    return (
        <>
            <header className="bg-gray-100 py-4 mb-6">
                <div className="container mx-auto flex items-center justify-between gap-4">
                    <Link href={"/"}>
                        <div className="flex items-center">
                            <img src="/images/wilma/multitask.png" alt="Wilma Logo" className="h-16 mr-4" />
                            <span className="text-4xl font-bold">Wilma</span>
                        </div>
                    </Link>
                </div>
            </header>

            <div className="about-wilma container mx-auto p-6 max-w-m text-justify">
                <h1 className="text-6xl font-bold mb-6">Über Wilma</h1>
                <p className="mb-4 text-2xl">
                    Herzlich Willkommen bei Wilma! <br />
                    Das Tool für eine intuitiv und erfolgreich durchgeführte Wesentlichkeitsanalyse.
                </p>
                <p className="mb-4 text-2xl">
                    Unser Tool hilft Ihnen dabei partizipativ und effektiv, die für Ihr Unternehmen wichtigsten
                    Nachhaltigkeitsthemen zu identifizieren, damit Sie sich auf das Wesentliche konzentrieren können.
                </p>
                <p className="mb-4 text-2xl">
                    Für einen Nachhaltigkeitsbericht ist die Wesentlichkeitsanalyse ein zentrales Element, um die
                    Relevanz der einzelnen Nachhaltigkeitsthemen für das Unternehmen zu bewerten. Mit Einführung der
                    European Sustainability Reporting Standards (ESRS) ist die doppelte Wesentlichkeitsanalyse zum
                    Pflichtbestandteil geworden.
                </p>

                <h3 className="font-bold">Wofür steht Wilma?</h3>

                <ul className="list-disc list-inside mb-8 text-2xl">
                    <li className="mb-2">
                        <span className="text-4xl font-bold" style={{ color: "var(--wilma-green)" }}>
                            W
                        </span>
                        esentliche Themen: Die Basis des Tools bildet die im ESRS enthaltene{" "}
                        <a href={"https://datenbank.nwb.de/Dokument/1035784_AR16/"} className="underline">
                            Tabelle AR 16
                        </a>{" "}
                        sowie die von der EFRAG zur Verfügung gestellte{" "}
                        <a
                            href={
                                "https://efrag.sharefile.com/share/view/s6e410fb208aa4685bf9c482ee405f48d/foa75419-44c9-4081-85a5-43217a6e8732"
                            }
                            className={"underline"}
                        >
                            Excel-Tabelle der Datenpunkte
                        </a>
                        . Ein ESG-Thema wird dann wesentlich und berichtspflichtig, wenn mindestens einer der beiden
                        Perspektiven Inside-Out oder Outside-In erfüllt ist.
                    </li>

                    <li className="mb-2">
                        <span className="text-4xl font-bold" style={{ color: "var(--wilma-green)" }}>
                            I
                        </span>
                        dentifizieren: Die Idee des Tools ist es, die Wesentlichkeitsanalyse gemeinsam und interaktiv
                        durchzuführen. Wir empfehlen den Einsatz von Wilma im Rahmen eines partizipativen Workshops mit
                        verantwortlichen, interessierten und betroffenen Mitarbeitern. Optional ist hier die Einbindung
                        von weiteren Stakeholdern.
                    </li>

                    <li className="mb-2">
                        <span className="text-4xl font-bold" style={{ color: "var(--wilma-green)" }}>
                            L
                        </span>
                        eicht gemacht: Um die Komplexität aus dem Thema Wesentlichkeitsanalyse zu nehmen wurde bei der
                        Entwicklung des Tools ein besonderer Fokus auf Usability gelegt. Wilma ist intuitiv,
                        nutzerfreundlich und leicht zu bedienen. Durch eine Schritt-für-Schritt Anleitung kann auch ohne
                        Vorkenntnisse eine Wesentlichkeitsanalyse durchgeführt werden.
                    </li>

                    <li className="mb-2">
                        <span className="text-4xl font-bold" style={{ color: "var(--wilma-green)" }}>
                            M
                        </span>
                        it: Durch Impulse von kleinen und mittleren Unternehmen aus verschiedenen Branchen wurde eine
                        digitale und praxisnahe Lösung für die Durchführung der Wesentlichkeitsanalyse entwickelt. Dabei
                        soll Wilma eine Alternative zu dem bisherigen häufig verwendeten Excel-basierten Ansatz
                        darstellen. Ziel ist es, die nachhaltigen Unternehmensaktivitäten für Stakeholder offen und
                        verständlich darzustellen, sodass eine Transparenz ermöglicht wird.
                    </li>

                    <li className="mb-2">
                        <span className="text-4xl font-bold" style={{ color: "var(--wilma-green)" }}>
                            A
                        </span>
                        ssistenz: Umfassende Unterstützungsmöglichkeiten helfen Ihnen dabei mit möglichst wenig Aufwand
                        in das Thema der Wesentlichkeitsanalyse einzusteigen. Eine Guided Tour leitet Sie dabei mit
                        Erklärungen über mögliche Funktionen und Anwendungen durch die verschiedenen Schritte bis hin
                        zur Erstellung einer visualisierten Wesentlichkeitsmatrix.
                    </li>
                </ul>

                <h2 className="text-5xl font-bold mb-4">Disclaimer</h2>

                <h3 className="font-bold">Haftungsbeschränkung für Inhalte des Tools:</h3>
                <p className={"mb-8 text-2xl"}>
                    Das Projektteam DiNaOpt4KMU übernimmt keine Haftung auf Aktualität, Richtigkeit und Vollständigkeit
                    der auf dieser Webseite zur Verfügung gestellten Inhalte.
                </p>

                <h3 className="font-bold">Haftung für ausgehende Links:</h3>
                <p className={"mb-8 text-2xl"}>
                    Das Projektteam DiNaOpt4KMU verlinkt innerhalb des Tools auf fremde Websites, durch diese
                    sogenannten Hyperlinks wird der Nutzer direkt auf die fremde Webseite geleitet. Das Setzen dieser
                    Links bedeutet nicht, dass sich das Projektteam DiNaOpt4KMU die hinter dem Link liegenden Inhalte zu
                    eigen macht.
                </p>

                <h3 className="font-bold">Urheberrechte:</h3>
                <p className={"mb-8 text-2xl"}>
                    Wilma und alle damit verbundenen Inhalte unterliegen dem deutschen Urheberrecht.
                </p>

                <h3 className="font-bold">Datenschutz:</h3>
                <p className={"mb-8 text-2xl"}>
                    Das Tool kann grundsätzlich ohne Eingabe von personenbezogenen Daten genutzt werden. Es werden keine
                    personenbezogenen Daten gespeichert.
                </p>

                <h2 className="text-5xl font-bold mb-4">Kontakt</h2>
                <p className="mb-8 text-2xl">
                    Westfälische Hochschule <br />
                    Standort Bocholt <br />
                    Fachbereich Wirtschaft und Informationstechnik <br />
                    Münsterstr. 265 <br />
                    DE-46397 Bocholt <br />
                    E-Mail:{" "}
                    <a className={"underline"} href={"mailto:dinaopt@w-hs.de"}>
                        dinaopt@w-hs.de
                    </a>{" "}
                    <br />
                    Homepage:{" "}
                    <a
                        className="underline"
                        href={"https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/"}
                    >
                        www.dinaopt.w-hs.de
                    </a>
                    <br />
                </p>
            </div>

            <Footer />
        </>
    );
}
