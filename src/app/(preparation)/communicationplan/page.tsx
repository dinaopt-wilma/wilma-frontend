'use client';

import React from 'react';
import NavButtons from "@/components/NavButtons/NavButtons";
import {Header} from "@/components/Header/Header";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {
    createCommunicationPlan,
    deleteCommunicationPlan,
    getAllCommunicationPlans,
    updateCommunicationPlan
} from "@/api/preparation/communicationplan";
import "./style.css";

export default function CommunicationPlan() {
    const communicationPlanColumns: ColumnDefinition<CommunicationPlan>[] = [
        {key: 'name', header: 'Bezeichnung', type: "string"},
        {key: 'target', header: 'Ziele und Zweck', type: "string"},
        {key: 'responsiblePerson', header: 'Verantwortliche/r', type: "string"},
        {key: 'recipient', header: 'Empfänger/in', type: "string"},
        {key: 'frequency', header: 'Zeitpunkt und Häufigkeit', type: "string"},
        {key: 'medium', header: 'Kommunikationsmedium', type: "string"},
        {key: 'comment', header: 'Bemerkungen', type: "string"},
    ];

    const communicationPlanApi: ApiFunctions<CommunicationPlan> = {
        getAll: getAllCommunicationPlans,
        create: createCommunicationPlan,
        update: updateCommunicationPlan,
        delete: deleteCommunicationPlan,
    };

    const newCommunicationPlanFactory = (): CommunicationPlan => ({
        name: "",
        target: "",
        responsiblePerson: "",
        recipient: "",
        frequency: "",
        medium: "",
        comment: ""
    });

    return (
            <div className={"communication-plan-page"}>
                <Header area="Festlegung grober Zeit- und Kommunikationsplan" step={0}/>

                <div className={"communication-plan-wrapper"}>
                    <GenericEditTable
                            title="Festlegung grober Zeit- und Kommunikationsplan"
                            columns={communicationPlanColumns}
                            api={communicationPlanApi}
                            newItemFactory={newCommunicationPlanFactory}
                    />

                    <div className="nav-section">
                        <NavButtons prevUrl={"/stakeholder"} nextUrl={"/businessanalysis"}/>
                    </div>
                </div>
            </div>
    );
};