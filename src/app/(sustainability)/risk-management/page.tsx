'use client'
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {getRiskDetails, updateRiskDetail} from "@/api/sustainability/riskManagement";
import "@/app/(sustainability)/risk-management/styles.css"
import NavButtons from "@/components/NavButtons/NavButtons";
import React from "react";
import RiskManagementPlot from "@/components/RiskManagementPlot/RiskManagementPlot";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import {Help} from "@/components/Help/Help";

export default function riskManagement() {
    const riskManagementApiFunctions: ApiFunctions<RiskDetail> = {
        getAll: getRiskDetails,
        update: updateRiskDetail
    }

    const riskManagementColumns: ColumnDefinition<RiskDetail>[] = [
        {key: "topic_name", header: "Bereich", type: "string", displayOnly: true},
        {key: "iro_text", header: "Risikobezeichnung ", type: "string", displayOnly: true},
        {key: "risk_impact", header: "Ausmaß ", type: "number", displayOnly: true},
        {key: "risk_probability", header: "Eintrittswahrscheinlichkeit ", type: "number", displayOnly: true},
        {key: "goals", header: "Definierte Ziele", type: "string"},
        {key: "measures", header: "Geplante Maßnahmen", type: "string"},
        {key: "notes", header: "Notizen ", type: "string"},
    ]

    const tabs: TabItem[] = [
        {
            label: "Tabelle",
            item: <GenericEditTable title={<>Risikotabelle<Help
                    message={"Diese dynamische Risikotabelle zeigt alle vorher identifizierten und bewerteten Risiken aus Schritt 2 und Schritt 3 an."}/></>}
                                    columns={riskManagementColumns}
                                    api={riskManagementApiFunctions}/>
        },
        {
            label: "Matrix",
            item: <RiskManagementPlot/>
        }
    ]

    return (
            <div className="risk-management-page">
                <div className="risk-management-main">
                    <TabMenu tabs={tabs}/>
                </div>
                <div className="nav-section">
                    <NavButtons prevUrl={"/strategy"} nextUrl={"/management-system"}/>
                </div>
            </div>
    )
}