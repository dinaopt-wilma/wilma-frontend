import {KpiContent} from "@/types/sustainability/outlookkpis";

export const kpiData: Record<string, KpiContent> = {
    energyConsumption: {
        title: "Energieverbrauch",
        measures: "Energieverbrauch pro Standort / Produkt / Prozess in MWh, Anteil erneuerbarer Energien in %",
        whyImportant: [
            "Energie- und Kosten sparen",
            "Emissionen reduzieren",
            "Effizienzpotenziale erkennen",
        ],
        reportingStandard: "ESRS E1-5, VSME B3",
    },
    carbonFootprint: {
        title: "CO²-Fußabdruck",
        measures: "Treibhausgasemissionen aus dem direkten Betrieb (Scope 1), der eingekauften Energie (Scope 2) und ggf. den Wertschöpfungskettenaktivitäten (Scope 3) in tCO₂-e",
        whyImportant: [
            "Emissionen entlang der Wertschöpfungskette sichtbar machen",
            "Gezielte Reduktionsmaßnahmen ableiten",
            "Klimaeinfluss von Produkten transparent machen",
            "Unterstützt Einhaltung regulatorischer Anforderungen",
        ],
        reportingStandard: "ESRS E1-6, VSME B3",
    },
    wasteAndRecycling: {
        title: "Abfallaufkommen und Recyclingquote",
        measures: "Gesamtabfall in kg / t, nach Kategorie (gefährlich / nicht gefährlich) und Standorten, sowie Anteil, welcher recycelt / wiederverwertet wird",
        whyImportant: [
            "Senkt Entsorgungs- und Materialkosten",
            "Reduziert Umweltbelastungen",
            "Stärkt die Kreislaufwirtschaft",
            "Zeigt Potenziale für Wiederverwendung und Recycling",
        ],
        reportingStandard: "ESRS E5-5, VSME B7",
    },
    workforceDiversity: {
        title: "Diversität der Belegschaft",
        measures: "Zusammensetzung der Belegschaft nach Geschlecht sowie die Verteilung in Führung und Fachfunktionen",
        whyImportant: [
            "Fördert Innovation und neue Perspektiven",
            "Verbessert die Zusammenarbeit",
            "Stärkt eine offene Unternehmenskultur",
            "Unterstützt faire und inklusive Prozesse",
        ],
        reportingStandard: "ESRS S1-6, ESRS S1-9, VSME B8",
    },
    turnoverRate: {
        title: "Fluktuationsrate",
        measures: "Anzahl der Beschäftigten, die im Berichtsjahr ausgeschieden sind / Durchschnittliche Anzahl der Beschäftigten im Berichtsjahr x 100",
        whyImportant: [
            "Zeigt Veränderungen in der Belegschaft",
            "Misst Zu- und Abgänge von Beschäftigten",
            "Gibt Hinweise auf Zufriedenheit und Arbeitsbedingungen",
            "Macht strukturelle Entwicklungen sichtbar",
        ],
        reportingStandard: "ESRS S1-6, ESRS S1-9, VSME B8",
    },
    workplaceSafety: {
        title: "Sicherheit am Arbeitsplatz",
        measures: "Anzahl der gemeldeten Arbeitsunfälle und Verletzungen",
        whyImportant: [
            "Macht Risiken frühzeitig sichtbar",
            "Verbessert gezielt Schutzmaßnahmen",
            "Reduziert Arbeitsunfälle",
            "Steigert Produktivität und Vertrauen im Betrieb",
        ],
        reportingStandard: "ESRS S1-9, VSME B9",
    },
    dataProtection: {
        title: "Datenschutz",
        measures: "Datenschutz- und Cybersicherheitsvorfälle",
        whyImportant: [
            "Macht Sicherheitsrisiken sichtbar",
            "Verbessert den Schutz sensibler Daten",
            "Stärkt Vertrauen und Stabilität im Unternehmen",
        ],
        reportingStandard: "/",
    },
    leadershipDiversity: {
        title: "Diversität des Leitungsorgans",
        measures: "Geschlechterverhältnisquote des Leitungs- und / oder Aufsichtsgremium",
        whyImportant: [
            "Bringt unterschiedliche Perspektiven ein",
            "Verbessert strategische Entscheidungen",
        ],
        reportingStandard: "ESRS 2 GOV-1, VSME B9",
    },
    antiCorruption: {
        title: "Bekämpfung von Korruption und Bestechung",
        measures: "Gesamtzahl der Verurteilungen wegen Verstößen gegen Rechtsvorschriften zur Bekämpfung von Korruption und Bestechung",
        whyImportant: [
            "Stärkt Transparenz und Integrität",
            "Reduziert rechtliche und finanzielle Risiken",
            "Fördert Vertrauen bei Mitarbeitenden und Partnern",
        ],
        reportingStandard: "ESRS G1-4, VSME B11",
    },
};