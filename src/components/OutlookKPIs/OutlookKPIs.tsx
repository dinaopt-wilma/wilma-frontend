'use client'
import {useState} from "react";
import Modal from "@/components/Modal/Modal";
import "@/components/OutlookKPIs/OutlookKPIs.css";
import {Help} from "@/components/Help/Help";
import {kpiData} from "@/components/OutlookKPIs/outlookKPIData";
import {KpiContent} from "@/types/sustainability/outlookkpis";

function KpiModalContent({kpi}: { kpi: KpiContent }) {
    return (
            <div>
                <p><b>Was es misst:</b> {kpi.measures}</p>
                <p><b>Warum es wichtig ist:</b></p>
                <ul className="outlook-kpis-modal-list">
                    {kpi.whyImportant.map((point, i) => (
                            <li key={i}>{point}</li>
                    ))}
                </ul>
                <p><b>Anschlussfähigkeit an Berichtsstandard:</b> {kpi.reportingStandard}</p>
            </div>
    );
}

export default function OutlookKPIs() {
    const [activeKpi, setActiveKpi] = useState<string | null>(null);

    const open = (key: string) => setActiveKpi(key);
    const close = () => setActiveKpi(null);

    return (
            <div className={"outlook-kpis-component"}>
                <h2>Ausblick KPIs <Help
                        message={"Es werden KPIs exemplarisch und in vereinfachter Art und Weise aufgeführt. Besonderheiten wie z.B. das „if-applicable“-Prinzip im VSME werden nicht weiter erläutert."}/>
                </h2>

                <p><b>Warum sind KPIs wichtig?</b></p>
                <ul className="outlook-kpis-list">
                    <li>Machen Fortschritte messbar</li>
                    <li>Zeigen Verbesserungspotenzial auf</li>
                    <li>Unterstützen datenbasierte Entscheidungen</li>
                    <li>Schaffen Transparenz und Vergleichbarkeit</li>
                    <li>Basis für Nachhaltigkeitsberichterstattung</li>
                    <li>Einsetzen als Frühwarnsystem</li>
                </ul>

                <p><b>Worauf man achten sollte?</b></p>

                <ul className="outlook-kpis-list">
                    <li>Fokus auf zentrale Nachhaltigkeitsthemen</li>
                    <li>Messbarkeit durch klare, verlässliche Daten</li>
                    <li>Konsistente Definition für bessere Vergleichbarkeit</li>
                </ul>

                <table className="outlook-kpis-table">
                    <thead>
                    <tr>
                        <th>Environment (E)</th>
                        <th>Social (S)</th>
                        <th>Governance (G)</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td onClick={() => open("energyConsumption")}>Energieverbrauch</td>
                        <td onClick={() => open("workforceDiversity")}>Diversität der Belegschaft</td>
                        <td onClick={() => open("dataProtection")}>Datenschutz</td>
                    </tr>
                    <tr>
                        <td onClick={() => open("carbonFootprint")}>CO²-Fußabdruck</td>
                        <td onClick={() => open("turnoverRate")}>Fluktuationsrate</td>
                        <td onClick={() => open("leadershipDiversity")}>Diversität des Leitungsorgans</td>
                    </tr>
                    <tr>
                        <td onClick={() => open("wasteAndRecycling")}>Abfallaufkommen und Recyclingquote</td>
                        <td onClick={() => open("workplaceSafety")}>Sicherheit am Arbeitsplatz</td>
                        <td onClick={() => open("antiCorruption")}>Bekämpfung von Korruption und Bestechung</td>
                    </tr>
                    </tbody>
                </table>

                <p><em>
                    Klicken Sie auf einen der KPI-Einträge in der Tabelle, um weitere
                    Informationen zu dem jeweiligen Kennzahl zu erhalten!
                </em></p>

                <Modal isOpen={activeKpi !== null} onClose={close} title={activeKpi ? kpiData[activeKpi].title : ''}>
                    {activeKpi && <KpiModalContent kpi={kpiData[activeKpi]}/>}
                </Modal>
            </div>
    );
}