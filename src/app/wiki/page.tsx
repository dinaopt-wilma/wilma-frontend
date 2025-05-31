import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import {Footer} from "@/components/Footer/Footer";
import Image from "next/image";

export default function Wiki() {
    return (
            <>
                <div className="about min-h-screen flex flex-col">
                    <SimpleHeader/>
                    <div className="about-wilma container mx-auto p-6 max-w-m text-justify">
                        <h1 className="text-6xl font-bold mb-6">Wiki</h1>
                        <h2 className="font-bold" style={{color: "var(--wilma-green)"}}>
                            Inhaltsverzeichnis
                        </h2>
                        <nav className="mb-6 text-2xl">
                            <ul className="list-decimal list-inside ml-4">
                                <li>
                                    <a href="#Einleitung" className="hover:underline">Einleitung</a>
                                </li>
                                <li>
                                    <a href="#AufbauundGeltungsbereichESRS" className="hover:underline">Aufbau und
                                        Geltungsbereich ESRS</a>
                                </li>
                                <li>
                                    <a href="#ESRS1undESRS2" className="hover:underline">ESRS 1 und ESRS
                                        2</a>
                                </li>
                                <li>
                                    <a href="#Wesentlichkeitsanalyse" className="hover:underline">
                                        Wesentlichkeitsanalyse</a>
                                </li>
                                <li>
                                    <a href="#IROs" className="hover:underline">IROs</a>
                                </li>
                                <li>
                                    <a href="#Bewertung" className="hover:underline">Bewertung</a>
                                </li>
                                <li>
                                    <a href="#Matrix" className="hover:underline">Matrix</a>
                                </li>
                                <li>
                                    <a href="#Anhang" className="hover:underline">Anhang</a>
                                </li>
                            </ul>
                        </nav>
                        <h2 id="Einleitung" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            1. Einleitung
                        </h2>
                        <p className="mb-4 text-2xl">
                            Im Januar 2023 ist die „Corporate Sustainability Reporting Directive“ (CSRD) von der EU
                            verabschiedet
                            worden. Dies ist eine Richtlinie zur Nachhaltigkeitsberichterstattung in Unternehmen. Die
                            Berichtsinhalte
                            werden durch verbindliche EU-Nachhaltigkeitsberichtstandards (European Sustainability
                            Reporting Standards - ESRS) standardisiert. Ziel ist unter anderem die Schaffung von
                            Transparenz und Vergleichbarkeit
                            in der Nachhaltigkeitsberichterstattung von Unternehmen.
                        </p>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://www.csr-in-deutschland.de/DE/CSR-Allgemein/CSR-Politik/CSR-in-der-EU/Corporate-Sustainability-Reporting-Directive/corporate-sustainability-reporting-directive-art.html"
                            >
                                https://www.csr-in-deutschland.de/DE/CSR-Allgemein/CSR-Politik/CSR-in-der-EU/Corporate-Sustainability-Reporting-Directive/corporate-sustainability-reporting-directive-art.html
                            </a>
                        </p>
                        <br/>
                        <h2 id="AufbauundGeltungsbereichESRS" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            2. Aufbau und Geltungsbereich ESRS
                        </h2>
                        <h3 className="underline">
                            Aufbau ESRS
                        </h3>
                        <p className="mb-4 text-2xl">
                            Die ESRS gibt Richtlinien für eine einheitliche Nachhaltigkeitsberichterstattung in der EU
                            vor. Das Set 1
                            hat zwölf Berichtsstandards – zwei Standards mit übergreifenden Anforderungen und 10
                            themenbezogene
                            Standards. Set 2 beinhaltet sektorspezifische Standards, die aktuell noch in der Entwicklung
                            beziehungsweise Vorbereitung sind. Insgesamt enthält die ESRS 1.178 Datenpunkte von denen
                            265 freiwillig sind.
                        </p>
                        <div className="flex justify-center items-center m-4">
                            <table className="Table border border-black">
                                <tbody>
                                <tr>
                                    <td className="border border-black"><p><strong>Themenübergreifend</strong></p></td>
                                    <td></td>
                                    <td><p><strong>Themenbezogene Standards</strong></p></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td className="border border-black"><p><strong></strong></p></td>
                                    <td className="border border-black"><p><strong>Umwelt</strong></p></td>
                                    <td className="border border-black"><p><strong>Soziales</strong></p></td>
                                    <td className="border border-black"><p><strong>Unternehmensführung</strong></p></td>
                                </tr>
                                <tr className="border border-black">
                                    <td className="border border-black"><p><strong>ESRS 1</strong><br/>Allgemeine Grundsätze
                                    </p>
                                        <ul>
                                            <li>(Keine Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS E1</strong><br/>Klimawandel</p>
                                        <ul>
                                            <li>(220 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS S1</strong><br/>Eigene Belegschaft
                                    </p>
                                        <ul>
                                            <li>(199 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS G1</strong><br/> Geschäftsverhalten</p>
                                        <ul>
                                            <li>(51 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr className="border border-black">
                                    <td className="border border-black"><p><strong>ESRS 2</strong><br/>Allgemeine Angaben
                                    </p>
                                        <ul>
                                            <li>(193 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS E2</strong> Umweltverschmutzung</p>
                                        <ul>
                                            <li>(68 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS S2</strong><br/> Beschäftigte in der
                                        Wertschöpfungskette</p>
                                        <ul>
                                            <li>(67 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td></td>
                                </tr>
                                <tr className="border border-black">
                                    <td className="border border-black"></td>
                                    <td className="border border-black"><p><strong>ESRS E3</strong><br/>Wasser- und
                                        Meeresressourcen</p>
                                        <ul>
                                            <li>(48 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS S3</strong><br/>Betroffene
                                        Gemeinschaften</p>
                                        <ul>
                                            <li>(65 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"></td>
                                </tr>
                                <tr className="border border-black">
                                    <td className="border border-black"></td>
                                    <td className="border border-black"><p><strong>ESRS E4</strong><br/>Biodiversität und
                                        Ökosysteme</p>
                                        <ul>
                                            <li>(119 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"><p><strong>ESRS S4</strong><br/> Verbraucher und
                                        Endnutzer</p>
                                        <ul>
                                            <li>(64 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"></td>
                                </tr>
                                <tr className="border border-black">
                                    <td className="border border-black"></td>
                                    <td className="border border-black"><p><strong>ESRS E5</strong></p><p>Ressourcennutzung
                                        und Kreislaufwirtschaft</p>
                                        <ul>
                                            <li>(84 Datenpunkte)</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black"></td>
                                    <td className="border border-black"></td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://www.haufe.de/sustainability/strategie/esrs-datenpunkte_575772_609010.html"
                            >
                                https://www.haufe.de/sustainability/strategie/esrs-datenpunkte_575772_609010.html
                            </a>
                        </p>
                        <h3 className="underline">
                            Geltungsbereich ESRS
                        </h3>
                        <div className="flex justify-center items-center m-4">
                            <table className="Table border border-black">
                                <thead>
                                <tr>
                                    <td className="border border-black"><p><strong>Berichtsjahr 2024</strong></p></td>
                                    <td className="border border-black"><p><strong>Berichtsjahr 2025</strong></p></td>
                                    <td className="border border-black"><p><strong>Berichtsjahr 2026</strong></p></td>
                                    <td className="border border-black"><p><strong>Berichtsjahr 2028</strong></p></td>
                                </tr>
                                </thead>
                                <tbody className="Table border border-black">
                                <tr>
                                    <td className="border border-black">
                                        Großunternehmen, die bereits in den Geltungsbereich der bislang gültigen
                                        Non-financial Reporting Directive gefallen sind.
                                    </td>
                                    <td className="border border-black">
                                        Unternehmen, die mindestens zwei der folgenden Kriterien erfüllen (unabhängig
                                        ihrer Kapitalmarktorientierung):<br/>
                                        &gt; 250 Beschäftigte<br/>
                                        &gt; 50 Mio. € Umsatz<br/>
                                        &gt; 25 Mio. € Bilanzsumme
                                    </td>
                                    <td className="border border-black">
                                        Alle börsennotierten kleinen und mittleren Unternehmen ab 10 Mitarbeitenden, mit
                                        Ausnahme von Kleinstunternehmen (Opt-Out Möglichkeit bis Geschäftsjahr 2028).
                                    </td>
                                    <td className="border border-black">
                                        Nicht-EU-Unternehmen mit EU-Niederlassungen oder EU-Tochterunternehmen und mehr
                                        als 150 Mio. EUR Nettoumsatzerlöse in der EU.
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mb-4 text-2xl">
                            <span className="underline mr-1 ml-0">Hinweis:</span>
                            Sie sind (noch) nicht berichtspflichtig? Um möglichen Anfragen von Stakeholdern oder
                            Geschäftspartnern zuvorzukommen, kann es sich für Ihr Unternehmen dennoch lohnen, sich
                            bereits frühzeitig mit der Richtlinie auseinanderzusetzen.
                        </p>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://www.umweltpakt.bayern.de/management/fachwissen/403/nachhaltigkeitsberichterstattung-csrd-richtlinie-esrs-standards"
                            >
                                https://www.umweltpakt.bayern.de/management/fachwissen/403/nachhaltigkeitsberichterstattung-csrd-richtlinie-esrs-standards
                            </a>
                        </p>
                        <br/>
                        <h2 id="ESRS1undESRS2" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            3. ESRS 1 und ESRS 2
                        </h2>
                        <p className="mb-4 text-2xl">
                            <span className="underline mr-1 ml-0">ESRS 1 Allgemeine Anforderungen:</span>
                            Wichtige Konzepte und Grundsätze, die bei der Berichterstattung im
                            Rahmen der CSRD zu beachten sind, werden vorgestellt.
                        </p>
                        <p className="mb-4 text-2xl">
                            <span className="underline mr-1 ml-0">ESRS 2 Allgemeine Angaben:</span>
                            Bietet Berichtsanforderungen, die im Rahmen der thematischen Standards
                            zu erfüllen sind, über die alle Unternehmen, unabhängig vom Sektor, berichten müssen. Dazu
                            nachfolgende Übersicht:
                        </p>
                        <div className="flex justify-center items-center m-4">
                            <table className="Table">
                                <tbody>
                                <tr>
                                    <td className={"border border-black"}><p>Grundlage für die Erstellung</p></td>
                                    <td className={"border border-black"}>
                                        <ul>
                                            <li>BP-1: Allgemeine Grundlagen für die Erstellung der
                                                Nachhaltigkeitserklärung
                                                (P)
                                            </li>
                                            <li>BP-2: Angaben im Zusammenhang mit spezifischen Umstände (P)</li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <td className={"border border-black"}><p>Governance</p></td>
                                    <td className={"border border-black"}>
                                        <ul>
                                            <li>GOV-1: Die Rolle der Verwaltungs-, Leitungs- und Aufsichtsorgane (P)
                                            </li>
                                            <li>GOV-2: Informationen und Nachhaltigkeitsaspekte, mit denen sich die von
                                                Verwaltungs-, Leitungs- und Aufsichtsorgane des Unternehmens befassen
                                                (P)
                                            </li>
                                            <li>GOV-3: Einbeziehung der nachhaltigkeitsbezogenen Leistung in
                                                Anreizsysteme (P)
                                            </li>
                                            <li>GOV-4: Erklärung zur Sorgfaltspflicht (P)</li>
                                            <li>GOV-5: Risikomanagement und Interne Kontrollen der
                                                Nachhaltigkeitsberichterstattung (P)
                                            </li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <td className={"border border-black"}><p>Strategie</p></td>
                                    <td className={"border border-black"}>
                                        <ul>
                                            <li>SBM-1: Strategie, Geschäftsmodell und Wertschöpfungskette (ÜA)</li>
                                            <li>SBM-2: Interessen und Standpunkte der Interessenträger (P)</li>
                                            <li>SBM-3: Wesentliche Auswirkungen, Risiken und Chancen und ihr
                                                Zusammenspiel mit
                                                Strategie und Geschäftsmodell (P)
                                            </li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <td className={"border border-black"}><p>Management der Auswirkungen, Risiken und
                                        Chancen</p></td>
                                    <td className={"border border-black"}>
                                        <ul>
                                            <li>IRO-1: Beschreibung der Verfahren zur Ermittlung und Bewertung der
                                                wesentlichen
                                                Auswirkungen, Risiken und Chancen (P)
                                            </li>
                                            <li>IRO-2: In ESRS enthaltene von der Nachhaltigkeitserklärung des
                                                Unternehmens
                                                abgedeckte Nachhaltigkeitsaspekte (P)
                                            </li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <td className={"border border-black"}><p>Mindestangabepflicht zu Strategien und
                                        Maßnahmen</p></td>
                                    <td className={"border border-black"}>
                                        <ul>
                                            <li>MDR-P: Strategien zum Umgang mit wesentlichen Nachhaltigkeitsaspekten
                                                (P)
                                            </li>
                                            <li>MDR-A: Maßnahmen und Mittel in Bezug auf wesentliche
                                                Nachhaltigkeitsaspekte
                                                (P)
                                            </li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <td className={"border border-black"}><p>Mindestangabepflicht zu Parameter und
                                        Ziele</p></td>
                                    <td className={"border border-black"}>
                                        <ul>
                                            <li>MDR-M: Parameter in Bezug auf wesentliche Nachhaltigkeitsaspekte</li>
                                        </ul>
                                        <ul>
                                            <li>MDR-T: Nachverfolgen der Wirksamkeit von Strategien und Maßnahmen durch
                                                Zielvorgaben (P)
                                            </li>
                                        </ul>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://www.haufe.de/finance/jahresabschluss-bilanzierung/esrs-ueberblick/was-enthaelt-der-esrs-2_188_614532.html"
                            >
                                https://www.haufe.de/finance/jahresabschluss-bilanzierung/esrs-ueberblick/was-enthaelt-der-esrs-2_188_614532.html
                            </a>
                        </p>
                        <br/>
                        <h2 id="Wesentlichkeitsanalyse" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            4. Wesentlichkeitsanalyse
                        </h2>
                        <p className="mb-4 text-2xl">
                            Wesentlichkeitsanalyse ist ein Vorgehen zum Identifizieren und Bewerten unterschiedlicher
                            Nachhaltigkeitsthemen für das Unternehmen. Sie bildet dabei eine Grundlage für die
                            Nachhaltigkeitsberichterstattung. Das Ergebnis der Wesentlichkeitsanalyse entscheidet über
                            die zu berichtenden Datenpunkte
                            und Inhalte. Für die Durchführung einer Wesentlichkeitsanalyse gibt es verschiedene
                            Vorgehensweisen.
                            Die Wesentlichkeitsanalyse sollte kein einmaliges Ergebnis sein, sondern laufend
                            aktualisiert werden.
                        </p>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://www.haufe.de/sustainability/strategie/wesentlichkeitsanalyse/wesentlichkeitsanalyse-definition_575772_601642.html"
                            >
                                https://www.haufe.de/sustainability/strategie/wesentlichkeitsanalyse/wesentlichkeitsanalyse-definition_575772_601642.html
                            </a>
                        </p>
                        <p className="mb-4 text-2xl">
                            In einem Projekt-Prototypen für die Durchführung einer Wesentlichkeitsanalyse
                            wird aktuell nachfolgendes Vorgehen vorgeschlagen.
                            Im Vorfeld sollte sich zwingend mit dem Unternehmensprofil
                            und den Stakeholdern des Unternehmens auseinandergesetzt werden.
                        </p>
                        <div className="flex justify-center items-center m-4">
                            <Image
                                    src="/images/WilmaSteps.png"
                                    alt="Wilma Arbeitsschritte"
                                    width={800}
                                    height={550}
                            />
                        </div>
                        <p className="mb-4 text-xl">
                            Quelle: WHS, Eigene Darstellung
                        </p>
                        <h2 id="IROs" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            5. IROs
                        </h2>
                        <p className="mb-4 text-2xl">
                            Die Identifikation unternehmensspezifischer IROs ist sehr entscheidend. Die IROs werden in
                            zwei Bereich eingeteilt:
                        </p>
                        <div className="mb-4 text-2xl">
                            <ul className="list-disc list-inside ml-6">
                                <li>
                                    Risiken und Chancen = Finanzielle Wesentlichkeit (Outside-In)
                                    <ul className="list-[circle] ml-16">
                                        <li>
                                            Finanzielle Auswirkungen von Nachhaltigkeitsthemen auf Geschäftsverlauf,
                                            Geschäftsergebnis und Lage des Unternehmens
                                        </li>
                                    </ul>
                                </li>
                                <li>
                                    Auswirkungen = Wesentlichkeit der Auswirkungen (Inside-Out)
                                    <ul className="list-[circle] ml-16">
                                        <li>
                                            Auswirkungen des Unternehmens auf Nachhaltigkeitsthemen
                                        </li>
                                    </ul>
                                </li>
                            </ul>
                        </div>

                        <p className="mb-4 text-2xl">
                            Hinweis: Die IROs müssen den Themen der AR16 zugeordnet werden. Zuordnung mindestens auf
                            Unterthemen empfohlen.

                        </p>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://www.deutscher-nachhaltigkeitskodex.de/media/4ijpazw4/dnk_iros-impacts-risks-and-opportunities.pdf"
                            >
                                https://www.deutscher-nachhaltigkeitskodex.de/media/4ijpazw4/dnk_iros-impacts-risks-and-opportunities.pdf
                            </a>
                        </p>
                        <h2 id="Bewertung" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            6. Bewertung
                        </h2>
                        <p className="mb-4 text-2xl">
                            Die Bewertung erfolgt nach unten aufgeführten Kriterien. Im Vorfeld ist eine
                            Bewertungsskala
                            festzulegen,
                            beispielsweise kann diese von 1 bis 5 sein, da es im ESRS keine definierte
                            Bewertungsskala
                            gibt.
                            Unternehmen legen diese selbst fest und müssen die Entscheidung begründen.
                        </p>
                        <div className="flex justify-center items-center m-4">
                            <Image
                                    src="/images/TopicRating.png"
                                    alt="Wesentlichkeitsbewertung"
                                    width={700}
                                    height={500}
                            />
                        </div>
                        <p className="mb-4 text-xl">
                            Quelle: In Anlehnung an Der Betrieb, Nr. 34, 19.08.2024, Seite 2041.
                        </p>
                        <h2 id="Matrix" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            7. Matrix
                        </h2>
                        <p className="mb-4 text-2xl">
                            Ergebnis des Prozesses ist eine Matrix, auf der die Themen verortet werden. Alle Themen,
                            die
                            entsprechend
                            der Outside-in oder der Inside-out Perspektive als wesentlich identifiziert wurden und
                            über
                            den
                            Grenzwert liegen, gelten als wesentlich im Sinne der ESRS. Auch hier macht der ESRS
                            keine
                            Vorgaben
                            zum Schwellenwert. Die Festlegung vom Schwellenwert müssen Unternehmen begründen.
                        </p>
                        <div className="flex justify-center items-center m-4">
                            <Image
                                    src="/images/RatingMatrix(NegativEffects).png"
                                    alt="Wesentlichkeitsmatrix (Negative Aspekte)"
                                    width={700}
                                    height={650}
                            />
                        </div>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://betterearth.partners/de/wissen/csrd-wesentlichkeitsanalyse-csrd/"
                            >
                                https://betterearth.partners/de/wissen/csrd-wesentlichkeitsanalyse-csrd/
                            </a>
                        </p>
                        <h2 id="Anhang" className="font-bold" style={{color: "var(--wilma-green)"}}>
                            8. Anhang
                        </h2>
                        <p className="mb-4 text-2xl">
                            Übersicht Tabelle AR16
                        </p>
                        <div className="flex justify-center items-center m-4">
                            <table className="table-auto w-full border border-black">
                                {/* Tabellenkopf */}
                                <thead>
                                <tr>
                                    <th
                                            className="border border-black p-2 text-center align-top"
                                            rowSpan={1}
                                            colSpan={1}
                                    >
                                        Themenbezogener ESRS
                                    </th>
                                    <th
                                            className="border border-black p-2 text-center align-top"
                                            colSpan={3}
                                    >
                                        In themenbezogenen ESRS behandelte Nachhaltigkeitsaspekte
                                    </th>
                                </tr>
                                <tr>
                                    <th className="border border-black p-2 text-center align-top">
                                        &nbsp;
                                    </th>
                                    <th className="border border-black p-2 text-center align-top">
                                        Thema
                                    </th>
                                    <th className="border border-black p-2 text-center align-top">
                                        Unterthema
                                    </th>
                                    <th className="border border-black p-2 text-center align-top">
                                        Unter-Unterthemen
                                    </th>
                                </tr>
                                </thead>

                                {/* Tabellenkörper */}
                                <tbody>
                                {/* ESRS E1 */}
                                <tr>
                                    <td className="border border-black p-2 align-top">
                                        <div className="font-bold">ESRS E1</div>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Klimawandel
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Anpassung an den Klimawandel</li>
                                            <li>Klimaschutz</li>
                                            <li>Energie</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        &nbsp;
                                    </td>
                                </tr>

                                {/* ESRS E2 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS E2
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Umweltverschmutzung
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Luftverschmutzung</li>
                                            <li>Wasserverschmutzung</li>
                                            <li>Bodenverschmutzung</li>
                                            <li>Verschmutzung von lebenden Organismen und Nahrungsressourcen</li>
                                            <li>Besorgniserregende Stoffe</li>
                                            <li>Besonders besorgniserregende Stoffe</li>
                                            <li>Mikroplastik</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        &nbsp;
                                    </td>
                                </tr>

                                {/* ESRS E3 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS E3
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Wasser- und Meeresressourcen
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Wasser</li>
                                            <li>Meeresressourcen</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Wasserverbrauch</li>
                                            <li>Wasserentnahme</li>
                                            <li>Ableitung von Wasser</li>
                                            <li>Ableitung von Wasser in die Ozeane</li>
                                            <li>Gewinnung und Nutzung von Meeresressourcen</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS E4 - Teil 1 */}
                                <tr>
                                    <td
                                            className="border border-black p-2 align-top font-bold"
                                            rowSpan={4}
                                    >
                                        ESRS E4
                                    </td>
                                    <td
                                            className="border border-black p-2 align-top"
                                            rowSpan={4}
                                    >
                                        Biologische Vielfalt und Ökosysteme
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Direkte Ursachen des Biodiversitätsverlusts</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Klimawandel</li>
                                            <li>Landnutzungsänderungen, Süßwasser- und Meeresnutzungsänderungen</li>
                                            <li>Direkte Nutzung</li>
                                            <li>Invasive gebietsfremde Arten</li>
                                            <li>Umweltverschmutzung</li>
                                            <li>Sonstige</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS E4 - Teil 2 */}
                                <tr>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Auswirkungen auf den Zustand der Arten</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <div>Beispiele:</div>
                                        <ul className="list-disc list-inside ml-4 space-y-1">
                                            <li>Populationsgröße von Arten</li>
                                            <li>Globales Ausrottungsrisiko von Arten</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS E4 - Teil 3 */}
                                <tr>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Auswirkungen auf den Umfang und den Zustand von Ökosystemen</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <div>Beispiele:</div>
                                        <ul className="list-disc list-inside ml-4 space-y-1">
                                            <li>Landdegradation</li>
                                            <li>Wüstenbildung</li>
                                            <li>Bodenversiegelung</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS E4 - Teil 4 */}
                                <tr>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Auswirkungen und Abhängigkeiten von Ökosystemdienstleistungen</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                </tr>

                                {/* ESRS E5 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS E5
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Kreislaufwirtschaft
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Ressourcenzuflüsse, einschließlich Ressourcennutzung</li>
                                            <li>Ressourcenabflüsse im Zusammenhang mit Produkten und Dienstleistungen
                                            </li>
                                            <li>Abfälle</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                </tr>

                                {/* ESRS S1 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS S1
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Arbeitskräfte des Unternehmens
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Arbeitsbedingungen</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Sichere Beschäftigung</li>
                                            <li>Arbeitszeit</li>
                                            <li>Angemessene Entlohnung</li>
                                            <li>Sozialer Dialog</li>
                                            <li>
                                                Vereinigungsfreiheit, Existenz von Betriebsräten und Rechte
                                                der Arbeitnehmer auf Information, Anhörung und Mitbestimmung
                                            </li>
                                            <li>
                                                Tarifverhandlungen, einschließlich der Quote der durch
                                                Tarifverträge abgedeckten Arbeitskräfte
                                            </li>
                                            <li>Vereinbarkeit von Berufs- und Privatleben</li>
                                            <li>Gesundheitsschutz und Sicherheit</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S1 - Gleichbehandlung und Chancengleichheit für alle */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Gleichbehandlung und Chancengleichheit für alle</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Gleichstellung der Geschlechter und gleicher Lohn für gleiche Arbeit
                                            </li>
                                            <li>Schulungen und Kompetenzentwicklung</li>
                                            <li>Beschäftigung und Inklusion von Menschen mit Behinderungen</li>
                                            <li>Maßnahmen gegen Gewalt und Belästigung am Arbeitsplatz</li>
                                            <li>Vielfalt</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S1 - Sonstige arbeitsbezogene Rechte */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Sonstige arbeitsbezogene Rechte</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Kinderarbeit</li>
                                            <li>Zwangsarbeit</li>
                                            <li>Angemessene Unterbringung</li>
                                            <li>Datenschutz</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S2 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS S2
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Arbeitskräfte in der Wertschöpfungskette
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Arbeitsbedingungen</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Sichere Beschäftigung</li>
                                            <li>Arbeitszeit</li>
                                            <li>Angemessene Entlohnung</li>
                                            <li>Sozialer Dialog</li>
                                            <li>Vereinigungsfreiheit, einschließlich der Existenz von Betriebsräten</li>
                                            <li>Tarifverhandlungen</li>
                                            <li>Vereinbarkeit von Berufs- und Privatleben</li>
                                            <li>Gesundheitsschutz und Sicherheit</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S2 - Gleichbehandlung und Chancengleichheit für alle */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Gleichbehandlung und Chancengleichheit für alle</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Gleichstellung der Geschlechter und gleicher Lohn für gleiche Arbeit
                                            </li>
                                            <li>Weiterbildung und Kompetenzentwicklung</li>
                                            <li>Beschäftigung und Inklusion von Menschen mit Behinderungen</li>
                                            <li>Maßnahmen gegen Gewalt und Belästigung am Arbeitsplatz</li>
                                            <li>Vielfalt</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S2 - Sonstige arbeitsbezogene Rechte */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Sonstige arbeitsbezogene Rechte</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Kinderarbeit</li>
                                            <li>Zwangsarbeit</li>
                                            <li>Angemessene Unterbringung</li>
                                            <li>Wasser- und Sanitäreinrichtungen</li>
                                            <li>Datenschutz</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S3 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS S3
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Betroffene Gemeinschaften
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Wirtschaftliche, soziale und kulturelle Rechte von Gemeinschaften</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Angemessene Unterbringung</li>
                                            <li>Angemessene Ernährung</li>
                                            <li>Wasser- und Sanitäreinrichtungen</li>
                                            <li>Bodenbezogene Auswirkungen</li>
                                            <li>Sicherheitsbezogene Auswirkungen</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S3 - Bürgerrechte und politische Rechte */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Bürgerrechte und politische Rechte von Gemeinschaften</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Meinungsfreiheit</li>
                                            <li>Versammlungsfreiheit</li>
                                            <li>Auswirkungen auf Menschenrechtsverteidiger</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S3 - Rechte indigener Völker */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Rechte indigener Völker</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Freiwillige und in Kenntnis der Sachlage erteilte vorherige Zustimmung
                                            </li>
                                            <li>Selbstbestimmung</li>
                                            <li>Kulturelle Rechte</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S4 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS S4
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Verbraucher und Endnutzer
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Informationsbezogene Auswirkungen für Verbraucher und/oder Endnutzer
                                            </li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Datenschutz</li>
                                            <li>Meinungsfreiheit</li>
                                            <li>Zugang zu (hochwertigen) Informationen</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S4 - Persönliche Sicherheit von Verbrauchern */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Persönliche Sicherheit von Verbrauchern und/oder Endnutzern</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Gesundheitsschutz und Sicherheit</li>
                                            <li>Persönliche Sicherheit</li>
                                            <li>Kinderschutz</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS S4 - Soziale Inklusion */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Soziale Inklusion von Verbrauchern und/oder Endnutzern</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Nichtdiskriminierung</li>
                                            <li>Zugang zu Produkten und Dienstleistungen</li>
                                            <li>Verantwortliche Vermarktungspraktiken</li>
                                        </ul>
                                    </td>
                                </tr>

                                {/* ESRS G1 */}
                                <tr>
                                    <td className="border border-black p-2 align-top font-bold">
                                        ESRS G1
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        Unternehmensführung
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Unternehmenskultur</li>
                                            <li>Schutz von Hinweisgebern (Whistleblowers)</li>
                                            <li>Tierschutz</li>
                                            <li>Politisches Engagement und Lobbytätigkeiten</li>
                                            <li>Management der Beziehungen zu Lieferanten, einschließlich
                                                Zahlungspraktiken
                                            </li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        &nbsp;
                                    </td>
                                </tr>

                                {/* ESRS G1 - Korruption und Bestechung */}
                                <tr>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">&nbsp;</td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Korruption und Bestechung</li>
                                        </ul>
                                    </td>
                                    <td className="border border-black p-2 align-top">
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>Vermeidung und Aufdeckung einschließlich Schulung</li>
                                            <li>Vorkommnisse</li>
                                        </ul>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="mb-4 text-xl">
                            Quelle:
                            <a className="underline text-blue-500"
                               href="https://datenbank.nwb.de/Dokument/1035784_AR16/"
                            >
                                https://datenbank.nwb.de/Dokument/1035784_AR16/
                            </a>
                        </p>
                    </div>
                    <Footer/>
                </div>
            </>
    )
}