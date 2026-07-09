'use client';

import React, {useState} from 'react';
import {
    createStakeholder,
    deleteStakeholder,
    getAllStakeholders,
    reorderStakeholders,
    updateStakeholder,
} from '@/api/preparation/stakeholder';
import {Stakeholder, StakeholderCategory} from '@/types/preparation/stakeholder';
import NavButtons from "@/components/NavButtons/NavButtons";
import {Help} from "@/components/Help/Help";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import "@/app/(preparation)/stakeholder/style.css"
import StakeholderMatrix from "@/components/Stakeholder/StakeholderMatrix";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";

const helpMessages = {
    "interesse": "Der Grad, in dem ein Stakeholder von den Ergebnissen des Projekts betroffen ist und welche Erwartungen er an das Projekt hat.",
    "einfluss": "Die Fähigkeit eines Stakeholders, Entscheidungen zu beeinflussen oder Ressourcen bereitzustellen, die für das Projekt relevant sind."
}

export default function StakeholderPage() {
    const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);

    const apiFunctions: ApiFunctions<Stakeholder> = {
        getAll: getAllStakeholders,
        create: createStakeholder,
        update: updateStakeholder,
        delete: deleteStakeholder
    };

    const newItemFactory = (): Stakeholder => ({
        type: '',
        category: StakeholderCategory.INTERNAL,
        impact: 1,
        interest: 1,
        reason: '',
    });

    const columns: ColumnDefinition<Stakeholder>[] = [
        {
            key: 'type',
            header: 'Bezeichnung',
            type: 'string'
        },
        {
            key: 'category',
            header: 'Kategorie',
            type: 'dropdown',
            dropdownOptions: [
                {value: StakeholderCategory.INTERNAL, label: 'intern'},
                {value: StakeholderCategory.EXTERNAL, label: 'extern'},
                {value: StakeholderCategory.QUIET, label: 'still'}
            ]
        },
        {
            key: 'impact',
            header:
                    <span className="help-icon-table-header">
                        Einfluss (1-5) <Help message={helpMessages.einfluss}/>
                    </span>,
            type: 'number',
            min: 1,
            max: 5
        },
        {
            key: 'interest',
            header:
                    <span className="help-icon-table-header">
                        Interesse (1-5) <Help message={helpMessages.interesse}/>
                    </span>,
            type: 'number',
            min: 1,
            max: 5
        },
        {
            key: 'reason',
            header: 'Bemerkungen',
            type: 'string'
        }
    ];

    const tabs: TabItem[] = [
        {
            label: "Tabelle",
            item: <GenericEditTable
                    title={
                        <>
                            Stakeholder
                            <Help message={<>
                                Stakeholder (Deutsch: Anspruchsgruppe oder auch Interessensvertreter
                                genannt) <br/>
                                können Personen, Gruppen oder Organisationen sein, die von den
                                Aktivitäten <br/>
                                eines Unternehmens betroffen sind oder davon beeinflusst werden. Sie
                                können <br/>
                                in intern (Bsp.: Mitarbeitende), extern (Bsp.: Kunden) und still (Bsp.:
                                Natur) <br/>
                                eingeteilt werden.
                            </>}/>
                        </>
                    }
                    columns={columns}
                    api={apiFunctions}
                    newItemFactory={newItemFactory}
                    onItemsChange={(items: Stakeholder[]) => setStakeholders(items)}
                    draggable={{orderKey: "sort_order", onReorder: reorderStakeholders}}
                    showRowNumbers
            />
        },
        {
            label: "Matrix",
            item:
                    <div className="matrix-container">
                        <h2>
                            Stakeholder-Matrix
                            <Help message={
                                <>
                                    Die 4 Felder zeigen verschiedene Strategieansätze: <br/>
                                    Zufriedenstellen (Widerstände vermeiden), <br/>
                                    Schlüsselfiguren (Eng einbinden), <br/>
                                    Überwachen (Monitoring mit geringem Aufwand), <br/>
                                    Informieren (Regelmäßig informieren)
                                </>
                            }/>
                        </h2>
                        <StakeholderMatrix
                                //@ts-ignore
                                stakeholders={stakeholders}
                        />
                    </div>
        }
    ]

    return (
            <div className="stakeholder-page">
                <div className="stakeholder-main">
                    <TabMenu tabs={tabs}/>
                </div>
                <div className="nav-section">
                    <NavButtons prevUrl={"/communication-plan"} nextUrl={"/business-analysis"}/>
                </div>
            </div>
    );
};