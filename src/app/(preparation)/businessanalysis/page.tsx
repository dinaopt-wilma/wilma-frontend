'use client'
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {
    createCorporateAnalysis,
    deleteCorporateAnalysis,
    getAllCorporateAnalyses,
    updateCorporateAnalysis
} from "@/api/preparation/corporateAnalysis";
import {
    createEnvironmentAnalysis,
    deleteEnvironmentAnalysis,
    getAllEnvironmentAnalyses,
    updateEnvironmentAnalysis
} from "@/api/preparation/environmentAnalysis";

import "@/app/(preparation)/businessanalysis/style.css"
import {Header} from "@/components/Header/Header";
import React from "react";
import SwotAnalysisPage from "@/components/SwotAnalysis/SwotAnalysisPage";
import NavButtons from "@/components/NavButtons/NavButtons";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";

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

    const tabs: TabItem[] = [
        {
            label: "Unternehmensanalyse",
            item: <GenericEditTable
                    title={""}
                    columns={corporateAnalysisColumns}
                    api={corporateAnalysisApi}
                    newItemFactory={newCorporateAnalysisFactory}
            />
        },
        {
            label: "Umfeldanalyse",
            item: <GenericEditTable
                    title={""}
                    columns={environmentAnalysisColumns}
                    api={environmentAnalysisApi}
                    newItemFactory={newEnvironmentAnalysisFactory}
            />
        },
        {
            label: "SWOT-Analyse",
            item: <SwotAnalysisPage/>
        }
    ];

    return (
            <div className={"businessanalysis-page"}>
                <Header area="Betrachtung Unternehmensanalyse und Umfeldanalyse" step={0}/>

                <div className={"tab-container"}>
                    <TabMenu tabs={tabs}/>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/communicationplan"} nextUrl={"/topics"}/>
                </div>
            </div>
    )
}