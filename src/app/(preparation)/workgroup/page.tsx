'use client';

import React from 'react';
import NavButtons from "@/components/NavButtons/NavButtons";
import {Header} from "@/components/Header/Header";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {createWorkGroup, deleteWorkGroup, getAllWorkGroups, updateWorkGroup} from "@/api/preparation/workgroup";
import "./style.css";

export default function WorkGroupPage() {
    const workGroupsColumns: ColumnDefinition<WorkGroup>[] = [
        {key: "last_name", header: "Nachname", type: "string"},
        {key: "first_name", header: "Vorname", type: "string"},
        {key: "function", header: "Funktion", type: "string"},
        {key: "department", header: "Abteilung", type: "string"},
        {key: "comment", header: "Bemerkung", type: "string"},
        {key: "is_primarily_responsible", header: "Hauptverantwortlich", type: "boolean"}
    ];

    const workGroupApi: ApiFunctions<WorkGroup> = {
        getAll: getAllWorkGroups,
        create: createWorkGroup,
        update: updateWorkGroup,
        delete: deleteWorkGroup
    };

    const newWorkGroupFactory = (): WorkGroup => ({
        last_name: "",
        first_name: "",
        function: "",
        department: "",
        comment: "",
        is_primarily_responsible: false
    });

    return (
            <div className={"workgroup-wrapper"}>
                <Header area="Kernteam" step={0}/>

                <div className={"workgroup-container"}>
                    <GenericEditTable
                            title={"Kernteam"}
                            columns={workGroupsColumns}
                            api={workGroupApi}
                            newItemFactory={newWorkGroupFactory}
                    />
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/companyprofile"} nextUrl={"/stakeholder"}/>
                </div>
            </div>
    );
};