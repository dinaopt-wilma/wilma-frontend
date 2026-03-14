'use client';

import React from 'react';
import NavButtons from "@/components/NavButtons/NavButtons";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {
    createWorkGroup,
    deleteWorkGroup,
    getAllWorkGroups,
    reorderWorkgroups,
    updateWorkGroup
} from "@/api/preparation/workgroup";
import "./style.css";

export default function WorkGroupPage() {
    const workGroupsColumns: ColumnDefinition<WorkGroup>[] = [
        {key: "last_name", header: "Nachname", type: "string"},
        {key: "first_name", header: "Vorname", type: "string"},
        {key: "function", header: "Funktion", type: "string"},
        {key: "department", header: "Abteilung", type: "string"},
        {key: "is_primarily_responsible", header: "Hauptverantwortlich", type: "boolean"},
        {key: "comment", header: "Bemerkungen", type: "string"},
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
                <div className={"workgroup-container"}>
                    <GenericEditTable
                            title={"Kernteam"}
                            columns={workGroupsColumns}
                            api={workGroupApi}
                            newItemFactory={newWorkGroupFactory}
                            draggable={{orderKey: "sort_order", onReorder: reorderWorkgroups}}
                    />
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/company-profile"} nextUrl={"/communication-plan"}/>
                </div>
            </div>
    );
};