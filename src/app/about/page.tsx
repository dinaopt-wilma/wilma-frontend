import {Footer} from "@/components/Footer/Footer";
import Link from "next/link";

export default function About(){
    return(
            <>

                <header className="bg-gray-100 py-4 mb-6">
                    <div className="container mx-auto flex items-center justify-between gap-4">
                        <Link href={"/"}><div className="flex items-center"><img src="/images/wilma/multitask.png" alt="Wilma Logo" className="h-16 mr-4"/><span
                                className="text-4xl font-bold">Wilma</span></div></Link>
                        <img src="/images/Logo_DiNaOpt4KMU_RGB.png" alt="Rechtes Logo" className="h-20 ml-4"/>
                    </div>
                </header>

                <div className="about-wilma container mx-auto p-6 max-w-m text-justify">
                    <h1 className="text-6xl font-bold mb-6 text-center">Über Wilma</h1>
                    <p className="mb-4 text-2xl">
                        Willkommen bei Wilma! Wilma ist eine digitale Plattform, die es kleinen und mittleren
                        Unternehmen (KMU)
                        ermöglicht, Nachhaltigkeitsberichte effizient und nutzerfreundlich zu erstellen. Unser Ziel ist
                        es, den Prozess
                        der Erstellung von Nachhaltigkeitsberichten zu vereinfachen, indem wir eine fundierte
                        Wesentlichkeitsanalyse
                        anbieten, die die relevanten Nachhaltigkeitsthemen für Ihr Unternehmen identifiziert.
                    </p>
                    <p className="mb-4 text-2xl">
                        Wilma hilft KMU dabei, Transparenz zu schaffen, Verantwortung zu übernehmen und die nachhaltige
                        Entwicklung des
                        Unternehmens auf Basis konkreter Daten voranzutreiben. Dabei legen wir besonderen Wert auf
                        Einfachheit und
                        Klarheit – damit auch Unternehmen ohne umfangreiche Ressourcen für Nachhaltigkeitsmanagement
                        ihre
                        Verantwortung wahrnehmen können.
                    </p>
                    <p className="mb-4 text-2xl">
                        Unsere Vision ist es, eine Welt zu schaffen, in der nachhaltiges Wirtschaften für jedes
                        Unternehmen zur
                        Selbstverständlichkeit wird – unkompliziert, nachvollziehbar und effektiv. Mit Wilma bieten wir
                        Ihnen ein Werkzeug,
                        das Ihnen hilft, Ihre Stakeholder zu informieren, Vertrauen aufzubauen und einen Beitrag zu
                        einer nachhaltigeren
                        Zukunft zu leisten.
                    </p>
                    <p className="mb-8 text-2xl">
                        Wilma ist Teil eines Forschungsprojekts, das nach Abschluss als Open Source Projekt
                        veröffentlicht wird. Das
                        Projekt wird von namhaften Praxispartnern unterstützt, die unsere Vision einer nachhaltigen
                        Wirtschaft teilen und
                        uns dabei helfen, Wilma zu einer praxisnahen und wertvollen Lösung für KMU zu machen.
                    </p>

                    <h2 className="text-5xl font-semibold mb-4 text-center">Warum Wilma?</h2>
                    <ul className="list-disc list-inside mb-8 text-2xl">
                        <li className="mb-2">
                            <strong>Einfachheit:</strong> Wilma ist intuitiv und leicht zu bedienen, damit auch ohne
                            Vorkenntnisse im Bereich
                            Nachhaltigkeitsmanagement Berichte erstellt werden können.
                        </li>
                        <li className="mb-2">
                            <strong>Wesentlichkeitsanalyse:</strong> Unser Tool analysiert die wichtigsten
                            Nachhaltigkeitsthemen für Ihr
                            Unternehmen, damit Sie sich auf das Wesentliche konzentrieren können.
                        </li>
                        <li className="mb-2">
                            <strong>Transparenz:</strong> Nachhaltigkeit bedeutet Verantwortung – Wilma unterstützt Sie
                            dabei, Ihre
                            nachhaltigen Aktivitäten für Ihre Stakeholder offen und verständlich darzustellen.
                        </li>
                    </ul>

                    <h2 className="text-5xl font-semibold mb-4 text-center">Unser Team</h2>
                    <p className="mb-8 text-2xl">
                        Wir sind ein engagiertes Team aus Studierenden und Experten aus den Bereichen Nachhaltigkeit,
                        Technologie und
                        Wirtschaft. Mit Wilma möchten wir einen Beitrag zur Transformation der Wirtschaft leisten und
                        Unternehmen dabei helfen,
                        ihren Beitrag zur nachhaltigen Entwicklung zu leisten. Uns verbindet die Leidenschaft für
                        nachhaltige Innovationen
                        und die Überzeugung, dass jede kleine Handlung einen großen Unterschied machen kann.
                    </p>

                    <h2 className="text-5xl font-semibold mb-4 text-center">Kontakt</h2>
                    <p className="text-2xl">
                        Interessiert? Dann kontaktieren Sie uns gerne! Gemeinsam können wir Ihre nachhaltige Zukunft
                        gestalten.
                    </p>
                </div>

                <Footer/>
            </>
    )
}