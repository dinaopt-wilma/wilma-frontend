'use client'
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {
    createCorporateAnalysis, deleteCorporateAnalysis,
    getAllCorporateAnalyses,
    updateCorporateAnalysis
} from "@/api/preparation/corporateAnalysis";
import {
    createEnvironmentAnalysis, deleteEnvironmentAnalysis,
    getAllEnvironmentAnalyses,
    updateEnvironmentAnalysis
} from "@/api/preparation/environmentAnalysis";

import "@/app/(preparation)/businessanalysis/businessanalysis.css"
import {Header} from "@/components/Header/Header";
import React from "react";
import SwotAnalysisPage from "@/components/SwotAnalysis/SwotAnalysisPage";
import NavButtons from "@/components/NavButtons/NavButtons";

export default function BusinessAnalysis() {
    const corporateAnalysisColumns: ColumnDefinition<CorporateAnalysis>[] = [
        {key: "internalStrength", header: "Welche Stärken hat Ihr Unternehmen?", type: "string"},
        {key: "internalWeakness", header: "Welche Schwächen hat Ihr Unternehmen?", type: "string"}
    ];

    const corporateAnalysisApi: ApiFunctions<CorporateAnalysis> = {
        getAll: getAllCorporateAnalyses,
        create: createCorporateAnalysis,
        update: updateCorporateAnalysis,
        delete: deleteCorporateAnalysis
    }

    const newCorporateAnalysisFactory = (): CorporateAnalysis => ({
        internalWeakness: "",
        internalStrength: ""
    });

    const environmentAnalysisColumns: ColumnDefinition<EnvironmentAnalysis>[] = [
        {key: "externalChance", header: "Welche Chancen bietet das Umfeld?", type: "string"},
        {key: "externalRisk", header: "Welche Risiken birgt das Umfeld?", type: "string"}
    ];

    const environmentAnalysisApi: ApiFunctions<EnvironmentAnalysis> = {
        getAll: getAllEnvironmentAnalyses,
        create: createEnvironmentAnalysis,
        update: updateEnvironmentAnalysis,
        delete: deleteEnvironmentAnalysis
    };

    const newEnvironmentAnalysisFactory = (): EnvironmentAnalysis => ({
        externalChance: "",
        externalRisk: ""
    });

    return (
            <>
                <Header area="Betrachtung Unternehmensanalyse und Umfeldanalyse" step={0}/>

                <div className={"table-container"}>
                    <GenericEditTable
                            title={"Unternehmensanalyse"}
                            columns={corporateAnalysisColumns}
                            api={corporateAnalysisApi}
                            newItemFactory={newCorporateAnalysisFactory}
                    />

                    <GenericEditTable
                            title={"Umfeldanalyse"}
                            columns={environmentAnalysisColumns}
                            api={environmentAnalysisApi}
                            newItemFactory={newEnvironmentAnalysisFactory}
                    />
                </div>

                <div className={"table-container"}>
                    <SwotAnalysisPage/>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/communicationplan"} nextUrl={"/topics"}/>
                </div>
            </>
    )
}