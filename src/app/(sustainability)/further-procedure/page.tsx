import NavButtons from "@/components/NavButtons/NavButtons";
import React from "react";
import "@/app/(sustainability)/further-procedure/styles.css"
import Image from "next/image";
import Link from "next/link";

export default function FurtherProcedure() {
    return (
            <div className={"further-procedure-page"}>
                <div className={"further-procedure-container"}>
                    <div className={"further-procedure-block"}>
                        <h2>Weiteres Vorgehen</h2>
                        <p>Vom Ergebnis der Wesentlichkeitsanalyse hin zum Nachhaltigkeitsbericht:</p>
                        <p>
                            Wir verweisen an dieser Stelle auf die kostenlose DNK-Webplattform. Diese bietet Unternehmen
                            Unterstützung unter anderem für die Auswahl der relevanten Datenpunkte bis zur Erstellung
                            eines Nachhaltigkeitsberichts. Auf der DNK-Webplattform können Sie aktuell zwischen den
                            folgenden Berichtsstandards auswählen:
                        </p>

                        <ul>
                            <li>Unternehmen ist berichtspflichtig im Sinne der CSRD</li>
                            <li>Unternehmen berichtet freiwillig nach ESRS Set1</li>
                            <li>Unternehmen berichtet freiwillig im Sinne der VSME</li>
                        </ul>
                    </div>

                    <div className={"further-procedure-block"}>
                        <p>
                            Für eine verpflichtende Berichterstattung im Sinne der CSRD müssen die Ergebnisse der
                            doppelten Wesentlichkeitsanalyse zwingend vorliegen. Weitere Informationen finden Sie unter:
                        </p>

                        <a target={"_blank"}
                           href={"https://www.deutscher-nachhaltigkeitskodex.de/"}>https://www.deutscher-nachhaltigkeitskodex.de/
                        </a>
                    </div>

                    <div className={"further-procedure-block"}>
                        <p>
                            Zudem hat die European Financial Reporting Advisory Group (EFRAG) ein VSME digital Template
                            (Excel basiert, Deutsch verfügbar) für die Erfassung der Daten und Kennzahlen
                            veröffentlicht. Eine aktuelle Version kann auf den Seiten der EFRAG kostenlos
                            heruntergeladen werden.
                        </p>

                        <a target={"_blank"}
                           href={"https://www.efrag.org/en"}>
                            https://www.efrag.org/en
                        </a>
                    </div>

                    <div className={"outro"}>
                        <Link href={"/dino"}>
                            <Image src={"/images/wilma/thumbs_up.png"} alt={"Wilma Thumbs Up"} width={200}
                                   height={200}/>
                        </Link>
                        Herzlichen Glückwunsch! <br/>
                        Sie haben alle Schritte erfolgreich abgeschlossen!
                    </div>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/management-system"} nextUrl={"/"}/>
                </div>
            </div>
    )
}