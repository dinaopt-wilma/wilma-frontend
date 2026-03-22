'use client';

import React from 'react';
import NavButtons from "@/components/NavButtons/NavButtons";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {
    createCommunicationPlan,
    deleteCommunicationPlan,
    getAllCommunicationPlans,
    reorderCommunicationPlans,
    updateCommunicationPlan
} from "@/api/preparation/communicationPlan";
import "./style.css";

export default function CommunicationPlan() {
    const communicationPlanColumns: ColumnDefinition<CommunicationPlan>[] = [
        {key: 'name', header: 'Bezeichnung', type: "string", placeholder: "Kick-off"},
        {
            key: 'target',
            header: 'Ziele und Zweck',
            type: "string",
            placeholder: "Projektstart, Rollenverteilung, Zielsetzung"
        },
        {key: 'responsiblePerson', header: 'Verantwortliche/r', type: "string", placeholder: "Projektleitung"},
        {key: 'recipient', header: 'Empfänger/in', type: "string", placeholder: "Projektteam, Stakeholder"},
        {
            key: 'frequency',
            header: 'Zeitpunkt und Häufigkeit',
            type: "string",
            placeholder: "Einmalig zu Projektbeginn"
        },
        {key: 'medium', header: 'Kommunikationsmedium', type: "string", placeholder: "Präsenz"},
        {key: 'comment', header: 'Bemerkungen', type: "string", placeholder: "Protokoll im Nachgang versenden"},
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
        comment: "",
        sort_order: 0,
    });

    return (
            <div className={"communication-plan-page"}>
                <div className={"communication-plan-wrapper"}>
                    <GenericEditTable
                            title="Festlegung grober Zeit- und Kommunikationsplan"
                            columns={communicationPlanColumns}
                            api={communicationPlanApi}
                            newItemFactory={newCommunicationPlanFactory}
                            draggable={{orderKey: "sort_order", onReorder: reorderCommunicationPlans}}
                    />
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/workgroup"} nextUrl={"/stakeholder"}/>
                </div>
            </div>
    );
};