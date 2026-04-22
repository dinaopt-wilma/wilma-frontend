import {ELearningTableColumn} from "@/components/E-Learning/ELearningTable";

export function getESRSKeyTopicsTableData(green: string, blue: string, red: string): ELearningTableColumn[] {
    return [
        {
            title: "Environment (E)",
            color: green,
            items: [
                {header: "ESRS E1", description: "Klimawandel"},
                {header: "ESRS E2", description: "Umweltverschmutzung"},
                {header: "ESRS E3", description: "Wasser- & Meeresressourcen"},
                {header: "ESRS E4", description: "Biologische Vielfalt & Ökosysteme"},
                {header: "ESRS E5", description: "Ressourcennutzung & Kreislaufwirtschaft"},
            ]
        },
        {
            title: "Social (S)",
            color: red,
            items: [
                {header: "ESRS S1", description: "Eigene Belegschaft"},
                {header: "ESRS S2", description: "Arbeitskräfte in der Wertschöpfungskette"},
                {header: "ESRS S3", description: "Betroffene Gemeinschaften"},
                {header: "ESRS S4", description: "Verbraucher und Endnutzer"}
            ]
        },
        {
            title: "Governance (G)",
            color: blue,
            items: [
                {header: "ESRS G1", description: "Geschäftsgebaren"}
            ]
        }
    ];
}

export function getVSMEBaseKeyTopicsTableData(green: string, blue: string, red: string, gray: string): ELearningTableColumn[] {
    return [
        {
            title: "Allgemeine Informationen",
            color: gray,
            items: [
                {header: "B1: Grundlagen für die Erstellung"},
                {header: "B2: Praktiken, Strategien und künftige Initiativen für den Übergang zu einer nachhaltigeren Wirtschaft"}
            ]
        },
        {
            title: "Environment (E)",
            color: green,
            items: [
                {header: "B3: Energie und Treibhausgasemissionen"},
                {header: "B4: Verschmutzung von Luft, Wasser und Boden"},
                {header: "B5: Biodiversität"},
                {header: "B6: Wasser"},
                {header: "B7: Ressourcennutzung, Kreislaufwirtschaft und Abfallmanagement"},
            ]
        },
        {
            title: "Social (S)",
            color: red,
            items: [
                {header: "B8: Arbeitskräfte - Allgemeine Merkmale"},
                {header: "B9: Arbeitskräfte - Gesundheit und Sicherheit"},
                {header: "B10: Arbeitskräfte - Vergütung, Tarifverhandlungen und Weiterbildung"}
            ]
        },
        {
            title: "Governance (G)",
            color: blue,
            items: [
                {header: "B11: Verurteilungen und Geldstrafen wegen Korruption und Bestechung"}
            ]
        }
    ]
}

export function getVSMEFullKeyTopicsTableData(green: string, blue: string, red: string, gray: string): ELearningTableColumn[] {
    return [
        {
            title: "Allgemeine Informationen",
            color: gray,
            items: [
                {header: "C1: Strategie: Geschäftsmodell und Nachhaltigkeitsinitiativen"},
                {header: "C2: Beschreibung der Praktiken, Strategie und künftige Initiativen für den Übergang zu einer nachhaltigeren Wirtschaft"}
            ]
        },
        {
            title: "Environment (E)",
            color: green,
            items: [
                {header: "C3: Treibhausgasreduktionsziele und Klimawandel"},
                {header: "C4: Klimarisiken"}
            ]
        },
        {
            title: "Social (S)",
            color: red,
            items: [
                {header: "C5: Weitere (allgemeine) Merkmale der Belegschaft"},
                {header: "C6: Zusätzliche Informationen zur eigenen Belegschaft - Menschenrechtsrichtlinien und -prozesse"},
                {header: "C7: Schwere Menschenrechtsvorfälle"}
            ]
        },
        {
            title: "Governance (G)",
            color: blue,
            items: [
                {header: "C8: Einnahmen aus bestimmten Sektoren und Ausschluss von EU-Referenzbenchmarks"},
                {header: "C9: Geschlechterverteilungsverhältnis im Leitungsgremium"}
            ]
        }
    ]
}