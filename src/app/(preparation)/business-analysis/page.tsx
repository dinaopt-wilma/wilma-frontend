'use client'
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";

import "@/app/(preparation)/business-analysis/style.css"
import React from "react";
import SwotAnalysisPage from "@/components/SwotAnalysis/SwotAnalysisPage";
import NavButtons from "@/components/NavButtons/NavButtons";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import {
    createInternalStrengths, createInternalWeakness, deleteInternalStrengths, deleteInternalWeakness,
    getAllInternalStrengths, getAllInternalWeaknesses,
    updateInternalStrengths, updateInternalWeakness
} from "@/api/preparation/corporateAnalysis";
import {
    createExternalChance, createExternalRisk,
    deleteExternalChance, deleteExternalRisk,
    getAllExternalChances, getAllExternalRisks,
    updateExternalChance, updateExternalRisk
} from "@/api/preparation/environmentAnalysis";
import {ExternalChance, ExternalRisk, Weight} from "@/types/preparation/environmentAnalysis";
import {InternalStrength, InternalWeakness} from "@/types/preparation/corporateAnalysis";

export default function BusinessAnalysis() {

    const weightOptions = [
        {value: Weight.very_high, label: "Sehr hoch"},
        {value: Weight.high, label: "Hoch"},
        {value: Weight.medium, label: "Mittel"},
        {value: Weight.low, label: "Niedrig"},
        {value: Weight.very_low, label: "Sehr niedrig"}
    ];

    const createWeightSort = <T extends { weight?: Weight }>(textKey: keyof T) =>
            (a: T, b: T): number => {
                const weightDiff = (b.weight ?? 0) - (a.weight ?? 0);
                if (weightDiff !== 0) return weightDiff;
                return String(a[textKey] ?? '').localeCompare(String(b[textKey] ?? ''));
            };

    const internalStrengthColumns: ColumnDefinition<InternalStrength>[] = [
        {key: "internalStrength", header: "Welche Stärken hat Ihr Unternehmen?", type: "string"},
        {
            key: "weight",
            header: "Gewichtung",
            type: "dropdown",
            dropdownOptions: weightOptions,
            placeholder: "Gewichtung auswählen",
            width: 15,
            align: "center",
        }
    ];

    const internalStrengthApi: ApiFunctions<InternalStrength> = {
        getAll: getAllInternalStrengths,
        create: createInternalStrengths,
        update: updateInternalStrengths,
        delete: deleteInternalStrengths
    };

    const newInternalStrengthFactory = (): InternalStrength => ({
        internalStrength: "",
        weight: undefined
    });

    const internalWeaknessColumns: ColumnDefinition<InternalWeakness>[] = [
        {key: "internalWeakness", header: "Welche Schwächen hat Ihr Unternehmen?", type: "string"},
        {
            key: "weight",
            header: "Gewichtung",
            type: "dropdown",
            dropdownOptions: weightOptions,
            placeholder: "Gewichtung auswählen",
            width: 15,
            align: "center",
        }
    ];

    const internalWeaknessApi: ApiFunctions<InternalWeakness> = {
        getAll: getAllInternalWeaknesses,
        create: createInternalWeakness,
        update: updateInternalWeakness,
        delete: deleteInternalWeakness
    };

    const newInternalWeaknessFactory = (): InternalWeakness => ({
        internalWeakness: "",
        weight: undefined
    });

    const externalChanceColumns: ColumnDefinition<ExternalChance>[] = [
        {key: "externalChance", header: "Welche Chancen bietet das Umfeld?", type: "string"},
        {
            key: "weight",
            header: "Gewichtung",
            type: "dropdown",
            dropdownOptions: weightOptions,
            placeholder: "Gewichtung auswählen",
            width: 15,
            align: "center",
        }
    ];

    const externalChanceApi: ApiFunctions<ExternalChance> = {
        getAll: getAllExternalChances,
        create: createExternalChance,
        update: updateExternalChance,
        delete: deleteExternalChance
    };

    const newExternalChanceFactory = (): ExternalChance => ({
        externalChance: "",
        weight: undefined
    });

    const externalRiskColumns: ColumnDefinition<ExternalRisk>[] = [
        {key: "externalRisk", header: "Welche Risiken birgt das Umfeld?", type: "string"},
        {
            key: "weight",
            header: "Gewichtung",
            type: "dropdown",
            dropdownOptions: weightOptions,
            placeholder: "Gewichtung auswählen",
            width: 15,
            align: "center",
        }
    ];

    const externalRiskApi: ApiFunctions<ExternalRisk> = {
        getAll: getAllExternalRisks,
        create: createExternalRisk,
        update: updateExternalRisk,
        delete: deleteExternalRisk
    };

    const newExternalRiskFactory = (): ExternalRisk => ({
        externalRisk: "",
        weight: undefined
    });

    const tabs: TabItem[] = [
        {
            label: "Unternehmensanalyse",
            item: <>
                <GenericEditTable
                        title={""}
                        columns={internalStrengthColumns}
                        api={internalStrengthApi}
                        newItemFactory={newInternalStrengthFactory}
                        sortConfig={createWeightSort<InternalStrength>("internalStrength")}
                />

                <GenericEditTable
                        title={""}
                        columns={internalWeaknessColumns}
                        api={internalWeaknessApi}
                        newItemFactory={newInternalWeaknessFactory}
                        sortConfig={createWeightSort<InternalWeakness>("internalWeakness")}
                />
            </>
        },
        {
            label: "Umfeldanalyse",
            item: <>
                <GenericEditTable
                        title={""}
                        columns={externalChanceColumns}
                        api={externalChanceApi}
                        newItemFactory={newExternalChanceFactory}
                        sortConfig={createWeightSort<ExternalChance>("externalChance")}
                />

                <GenericEditTable
                        title={""}
                        columns={externalRiskColumns}
                        api={externalRiskApi}
                        newItemFactory={newExternalRiskFactory}
                        sortConfig={createWeightSort<ExternalRisk>("externalRisk")}
                />
            </>
        },
        {
            label: "SWOT-Analyse",
            item: <SwotAnalysisPage/>
        }
    ];

    return (
            <div className={"businessanalysis-page"}>
                <div className={"tab-container"}>
                    <TabMenu tabs={tabs}/>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/stakeholder"} nextUrl={"/topics"}/>
                </div>
            </div>
    )
}