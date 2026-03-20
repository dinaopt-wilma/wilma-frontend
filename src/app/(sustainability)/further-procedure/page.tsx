"use client"
import NavButtons from "@/components/NavButtons/NavButtons";
import React from "react";
import "@/app/(sustainability)/further-procedure/styles.css"
import Image from "next/image";
import Link from "next/link";
import {fetchDNKTemplate} from "@/api/report";
import {keycloak} from "@/auth/keycloak";

export default function FurtherProcedure() {
    function downloadFromBase64(base64: string, contentType: string, filename: string) {
        const blob = new Blob(
                [Uint8Array.from(atob(base64), c => c.charCodeAt(0))],
                {type: contentType}
        )
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = filename
        a.click()
        URL.revokeObjectURL(url)
    }

    async function downloadFile() {
        const result = await fetchDNKTemplate(keycloak.token ?? "")
        if (result.success) {
            downloadFromBase64(result.data.base64, result.data.contentType, result.data.filename)
        }
    }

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
                        {/*
                        <p>
                            Die Ergebnisse der Wesentlichkeitsanalyse mit Wilma können mithilfe eines Excel-Exports zum
                            DNK übertragen
                            werden:
                        </p>

                        <button onClick={downloadFile}>
                            Daten exportieren
                        </button>
                        */}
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
                    <NavButtons prevUrl={"/management-system"} nextUrl={"/"} disableNext={true}/>
                </div>
            </div>
    )
}