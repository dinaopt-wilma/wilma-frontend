import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import {Footer} from "@/components/Footer/Footer";

export default function About() {
    return (
            <div className="about min-h-screen flex flex-col">
                <SimpleHeader/>
                <div className="about-wilma container mx-auto p-6 max-w-m text-justify">
                    <h1 className="text-6xl font-bold mb-6">Über Wilma</h1>
                    <p className="mb-4 text-2xl">
                        Herzlich Willkommen bei Wilma! <br/>
                        Das Tool für eine intuitiv und erfolgreich durchgeführte Wesentlichkeitsanalyse nach der
                        Corporate Sustainability Reporting Directive (CSRD).
                    </p>
                    <p className="mb-4 text-2xl">
                        Unser Tool hilft Ihnen dabei partizipativ und effektiv, die für Ihr Unternehmen wichtigsten
                        Nachhaltigkeitsthemen zu identifizieren, damit Sie sich auf das Wesentliche konzentrieren
                        können.
                    </p>
                    <p className="mb-4 text-2xl">
                        Für einen Nachhaltigkeitsbericht ist die Wesentlichkeitsanalyse ein zentrales Element, um die
                        Relevanz der einzelnen Nachhaltigkeitsthemen für das Unternehmen zu bewerten. Mit Einführung der
                        European Sustainability Reporting Standards (ESRS) ist die doppelte Wesentlichkeitsanalyse zum
                        Pflichtbestandteil geworden.
                    </p>
                    <p className="mb-4 text-2xl">
                        Dieses Tool garantiert keine Rechtssicherheit. Eine Absprache mit Ihrem Wirtschaftsprüfer ist
                        elementar für Ihren Nachhaltigkeitsbericht.
                    </p>

                        <h3 className="font-bold">
                            Wofür steht Wilma? Wesentliche Themen identifizieren leicht gemacht mit Assistenz
                        </h3>

                        <div className="mb-8 text-2xl">
                            <p className="mb-2">
                        <span className="text-4xl font-bold ml-0" style={{color: "var(--wilma-green)"}}>
                            W
                        </span>
                                esentlichkeit: Die Basis des Tools bildet die im ESRS enthaltene{" "}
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
                                . Ein ESG-Thema wird dann wesentlich und berichtspflichtig, wenn mindestens einer der
                                beiden
                                Perspektiven Inside-Out oder Outside-In erfüllt ist.
                            </p>

                            <p className="mb-2">
                        <span className="text-4xl font-bold ml-0" style={{color: "var(--wilma-green)"}}>
                            I
                        </span>
                                dentifikation: Die Idee des Tools ist es, die Wesentlichkeitsanalyse gemeinsam und
                                interaktiv
                                durchzuführen. Wir empfehlen den Einsatz von Wilma im Rahmen eines partizipativen
                                Workshops
                                mit
                                verantwortlichen, interessierten und betroffenen Mitarbeitern. Optional ist hier die
                                Einbindung
                                von weiteren Stakeholdern.
                            </p>

                            <p className="mb-2">
                        <span className="text-4xl font-bold ml-0" style={{color: "var(--wilma-green)"}}>
                            L
                        </span>
                                eichtigkeit: Um die Komplexität aus dem Thema Wesentlichkeitsanalyse zu nehmen wurde bei
                                der
                                Entwicklung des Tools ein besonderer Fokus auf Usability gelegt. Wilma ist intuitiv,
                                nutzerfreundlich und leicht zu bedienen. Durch eine Schritt-für-Schritt Anleitung kann
                                auch
                                ohne
                                Vorkenntnisse eine Wesentlichkeitsanalyse durchgeführt werden.
                            </p>

                            <p className="mb-2">
                        <span className="text-4xl font-bold ml-0" style={{color: "var(--wilma-green)"}}>
                            M
                        </span>
                                itgestaltung: Durch Impulse von kleinen und mittleren Unternehmen aus verschiedenen
                                Branchen
                                wurde eine digitale und praxisnahe Lösung für die Durchführung der
                                Wesentlichkeitsanalyse
                                entwickelt. Dabei soll Wilma eine Alternative zu dem bisherigen häufig verwendeten
                                Excel-basierten Ansatz darstellen. Ziel ist es, die nachhaltigen Unternehmensaktivitäten
                                für
                                Stakeholder offen und verständlich darzustellen, sodass eine Transparenz ermöglicht
                                wird.
                            </p>

                            <p className="mb-2">
                        <span className="text-4xl font-bold ml-0" style={{color: "var(--wilma-green)"}}>
                            A
                        </span>
                                ssistenz: Umfassende Unterstützungsmöglichkeiten helfen Ihnen dabei mit möglichst wenig
                                Aufwand in das Thema der Wesentlichkeitsanalyse einzusteigen. Eine Guided Tour leitet
                                Sie
                                dabei
                                mit Erklärungen über mögliche Funktionen und Anwendungen durch die verschiedenen
                                Schritte
                                bis
                                hin zur Erstellung einer visualisierten Wesentlichkeitsmatrix.
                            </p>
                        </div>
                </div>

                <Footer/>
            </div>
    );
}
