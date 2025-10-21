import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import {Footer} from "@/components/Footer/Footer";
import "@/app/about/style.css"

export default function About() {
    return (
            <div className="wilma-page">
                <SimpleHeader/>
                <div className="wilma-container container">
                    <h1>Über Wilma</h1>
                    <p>
                        Herzlich Willkommen bei Wilma! <br/>
                        Das Tool für eine intuitiv und erfolgreich durchgeführte Wesentlichkeitsanalyse nach der
                        Corporate Sustainability Reporting Directive (CSRD).
                    </p>
                    <p>
                        Unser Tool hilft Ihnen dabei partizipativ und effektiv, die für Ihr Unternehmen wichtigsten
                        Nachhaltigkeitsthemen zu identifizieren, damit Sie sich auf das Wesentliche konzentrieren
                        können.
                    </p>
                    <p>
                        Für einen Nachhaltigkeitsbericht ist die Wesentlichkeitsanalyse ein zentrales Element, um die
                        Relevanz der einzelnen Nachhaltigkeitsthemen für das Unternehmen zu bewerten. Mit Einführung der
                        European Sustainability Reporting Standards (ESRS) ist die doppelte Wesentlichkeitsanalyse zum
                        Pflichtbestandteil geworden.
                    </p>
                    <p>
                        Dieses Tool garantiert keine Rechtssicherheit. Eine Absprache mit Ihrem Wirtschaftsprüfer ist
                        elementar für Ihren Nachhaltigkeitsbericht.
                    </p>

                    <h3>
                        Wofür steht Wilma? Wesentliche Themen identifizieren leicht gemacht mit Assistenz
                    </h3>

                    <p>
                        <span className="first-letter-highlight">
                            W
                        </span>
                        esentlichkeit: Die Basis des Tools bilden, die im ESRS aufgeführten Themen. Ein ESG-Thema wird
                        dann wesentlich und berichtspflichtig, wenn mindestens einer der beiden Perspektiven Inside-Out
                        oder Outside-In erfüllt ist.
                    </p>

                    <p>
                        <span className="first-letter-highlight">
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

                    <p>
                        <span className="first-letter-highlight">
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

                    <p>
                        <span className="first-letter-highlight">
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

                    <p>
                        <span className="first-letter-highlight">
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

                <Footer/>
            </div>
    );
}
