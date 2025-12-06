'use client';

import React, {useState} from 'react';
import {
    createStakeholder,
    deleteStakeholder,
    getAllStakeholders,
    updateStakeholder,
} from '@/api/preparation/stakeholder';
import {Stakeholder, StakeholderCategory} from '@/types/preparation/stakeholder';
import NavButtons from "@/components/NavButtons/NavButtons";
import {Help} from "@/components/Help/Help";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import "@/app/(preparation)/stakeholder/style.css"
import StakeholderMatrix from "@/components/Stakeholder/StakeholderMatrix";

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

    return (
            <div className="stakeholder-page">
                <div className="stakeholder-main">
                    <div className="stakeholder-table-section">
                        <GenericEditTable
                                title="Stakeholder"
                                columns={columns}
                                api={apiFunctions}
                                newItemFactory={newItemFactory}
                                onItemsChange={(items: Stakeholder[]) => setStakeholders(items)}
                        />
                    </div>

                    <div className="matrix-container">
                        <h2>Stakeholder-Matrix</h2>
                        <StakeholderMatrix
                                //@ts-ignore
                                stakeholders={stakeholders}
                        />
                    </div>
                </div>
                <div className="nav-section">
                    <NavButtons prevUrl={"/workgroup"} nextUrl={"/communicationplan"}/>
                </div>
            </div>
    );
};