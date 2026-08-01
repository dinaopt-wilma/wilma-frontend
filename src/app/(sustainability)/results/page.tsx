"use client";
import "@/app/(sustainability)/results/styles.css"
import NavButtons from "@/components/NavButtons/NavButtons";
import React from "react";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {getAllEssentialTopics, updateEssentialTopic} from "@/api/sustainability/essentialTopic";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import {Help} from "@/components/Help/Help";
import PDCA from "@/components/PDCA/PDCA";

export default function ResultsPage() {
    const steps = [
        "Frühzeitige Auseinandersetzung mit der Thematik",
        "Absprache mit Wirtschaftsprüfer*In",
        "Einbeziehung der Stakeholder",
        "Nutzung Künstlicher Intelligenz",
        "Schaffung von Transparenz + interne und externe Kommunikation",
        "Regelmäßige Aktualisierung der Wesentlichkeitsanalyse",
        "Dokumentieren von Fortschritten, Lern- und Verbesserungsprozessen"
    ];

    const questions = [
        "Überrascht eines der Ergebnisse – positiv oder negativ?",
        "Welches Thema könnte das Geschäftsmodell in den nächsten Jahren stark beeinflussen?",
        "Wo erwarten interne und externe Stakeholder besonders hohe Standards?",
        "Gibt es Themen, bei denen das Unternehmen heute schon gut aufgestellt ist und die sichtbar werden sollten?",
        "Gibt es für Themen bereits Ziele, Maßnahmen oder Zuständigkeiten im Unternehmen?",
        "Bei welchem Thema gibt es den größten Handlungsdruck durch gesetzliche Vorgaben?",
        "Wo liegen kurzfristige \"Quick Wins\", die mit wenig Aufwand viel Wirkung haben?",
        "Welches Thema bietet nicht nur Risikominimierung, sondern auch Wachstums- oder Innovationschancen?"
    ]

    const renderPointsDisplay = (points: string[]) => {
        return (
                <ul className="step-list">
                    {points.map((step) => (
                            <li key={step} className="step-item">
                                {step}
                            </li>
                    ))}
                </ul>
        )
    }

    const essentialTopicApiFunctions: ApiFunctions<EssentialTopic> = {
        getAll: getAllEssentialTopics,
        update: updateEssentialTopic,
    }

    const essentialTopicColumns: ColumnDefinition<EssentialTopic>[] = [
        {key: "topic_name", header: "Wesentliches Thema", type: "string", displayOnly: true},
        {key: "goal", header: "Ziele", type: "string"},
        {key: "task", header: "Aufgaben / Maßnahmen", type: "string"},
        {key: "responsibility", header: "Verantwortlichkeiten", type: "string"},
        {key: "deadline", header: "Fristen / Zeitplan", type: "string"}
    ]

    const textComponent = () => {
        return (
                <div className={"results-container"}>
                    <h2>Best Practices</h2>
                    <p>
                        Die Ergebnisse einer doppelten Wesentlichkeitsanalyse zeigen die wichtigsten Themen für das
                        Unternehmen und deren Stakeholder. Sie bilden die Grundlage, um Schwerpunkte für die
                        Nachhaltigkeitsstrategie zu setzen, Ziele und Maßnahmen abzuleiten und diese im Unternehmen zu
                        verankern. Eine strategische Verknüpfung ist dabei essenziell. Die Ergebnisse können als
                        Grundlage für einen Nachhaltigkeitsbericht dienen. Dabei kann ein aktiver Austausch
                        bzw. Wissensmanagement und Kompetenzaufbau sowie das Einsehen von anderen öffentlichen
                        Nachhaltigkeitsberichten und Branchenspezifika hilfreich sein. Zudem sollten klare
                        Verantwortlichkeiten definiert werden und Unternehmensrisiken sollten priorisiert werden.
                        Weitere Best Practices nachfolgend aufgeführt:
                    </p>

                    {renderPointsDisplay(steps)}

                    <h3>
                        Möglicher Fragenkatalog:
                    </h3>

                    {renderPointsDisplay(questions)}
                </div>
        )
    }

    const tabs: TabItem[] = [
        {label: "Best Practices", item: textComponent()},
        {
            label: "Maßnahmenplan",
            item: <GenericEditTable title={<>Maßnahmenplan<Help
                    message={"Dieser dynamische Maßnahmenplan zeigt die wesentlichen Themen aus Schritt 4 bzw. beim VS grundsätzlich alle Themen des Basismoduls an."}/> </>}
                                    columns={essentialTopicColumns}
                                    api={essentialTopicApiFunctions}/>
        },
        {label: "PDCA-Zyklus", item: <PDCA/>}
    ]

    return (
            <div className={"results-page"}>
                <TabMenu tabs={tabs}/>

                <div className="nav-section">
                    <NavButtons prevUrl={"/summary"} nextUrl={"/strategy"}/>
                </div>
            </div>
    );
}