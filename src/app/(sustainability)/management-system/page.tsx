import React, {JSX} from "react";
import "@/app/(sustainability)/management-system/styles.css"
import NavButtons from "@/components/NavButtons/NavButtons";
import {isoTableData} from "@/app/(sustainability)/management-system/isoTableData";

export default function ManagementSystem() {

    const renderIsoTable = () => {
        const rows: JSX.Element [] = [];

        isoTableData.map((isoData) => {
            rows.push(
                    <tr key={isoData.name}>
                        <th colSpan={2}>{isoData.name}</th>
                    </tr>
            )

            isoData.points.map((point) => {
                rows.push(
                        <tr key={point.description}>
                            <td>{point.standard}</td>
                            <td>{point.description}</td>
                        </tr>
                )
            })
        })

        return (
                <table className={"management-system-table"}>
                    <tbody>
                    {rows}
                    </tbody>
                </table>
        )

    }

    return (
            <div className={"management-system-page"}>

                <div className={"management-system-container"}>

                    <h2>Verknüpfung mit Managementsystemen </h2>

                    <h3>Kern-ISO-Normen</h3>

                    {renderIsoTable()}

                    <div className={"management-system-block"}>
                        <h4>Weitere Hilfestellungen</h4>
                        <span>Umweltbundesamt (2026): Webbasierte EMAS-Plattform, online verfügbar unter:</span>
                        <br/>
                        <a target={"_blank"}
                           href={"https://www.emas.de/plattform"}
                        >
                            https://www.emas.de/plattform
                        </a>
                    </div>

                    <div className={"management-system-block"}>
                        <span>DIN (2023): Mapping CEN/ISO Standards with the ESRS, online verfügbar unter:</span>
                        <br/>
                        <a target={"_blank"}
                           href={"https://www.din.de/resource/blob/965864/64bba271026fa93beaa4b99abe9733af/normungslandkarte-nachhaltigkeitsberichterstattung-data.pdf"}
                        >
                            https://www.din.de/resource/blob/965864/64bba271026fa93beaa4b99abe9733af/normungslandkarte-nachhaltigkeitsberichterstattung-data.pdf
                        </a>
                    </div>

                    <div className={"management-system-block"}>
                        <span>EFRAG (2025): Synergien zwischen ESRS und EMAS, online verfügbar unter:</span>
                        <br/>
                        <a target={"_blank"}
                           href={"https://www.efrag.org/sites/default/files/sites/webpublishing/SiteAssets/Understanding%20the%20synergies%20between%20ESRS%20and%20EMAS.pdf"}
                        >
                            https://www.efrag.org/sites/default/files/sites/webpublishing/SiteAssets/Understanding%20the%20synergies%20between%20ESRS%20and%20EMAS.pdf
                        </a>
                    </div>

                    <div className={"management-system-block"}>
                        <span>SA8000: Zertifizierung für soziale Nachhaltigkeit und verantwortungsvolle Unternehmensführung</span>
                    </div>
                    <div className={"management-system-block"}>
                        <span>AA1000: Verifizierung von Nachhaltigkeitsberichten</span>
                    </div>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/risk-management"} nextUrl={"/further-procedure"}/>
                </div>
            </div>
    )
}