export type RoadmapStep = {
    title: string;
    description: string;
    inWilma: boolean;
}

export const roadmapSteps: RoadmapStep[] = [
    {
        title: "Vorbereitungen",
        description: "In dieser Phase wird u.a. das Projektteam zusammengestellt, Zuständigkeiten festgelegt und die" +
            "organisatorischen Grundlagen für die Nachhaltigkeitsberichterstattung geschaffen.",
        inWilma: true
    },
    {
        title: "Bestandsaufnahme",
        description: "Diese Phase dient der Erfassung bestehender Aktivitäten, Daten, Prozesse und Systeme mit " +
            "Nachhaltigkeitsbezug sowie der Identifikation erster Lücken und Verbesserungspotenziale.",
        inWilma: false
    },
    {
        title: "Stakeholder",
        description: "Hier werden die relevanten internen und externen Anspruchsgruppen identifiziert, analysiert " +
            "und über das geplante Vorgehen informiert bzw. aktiv mit einbezogen.",
        inWilma: true
    },
    {
        title: "Wesentlichkeitsanalyse",
        description: "In dieser Phase wird mit WILMA die doppelte Wesentlichkeitsanalyse durchgeführt, um die " +
            "wesentlichen Nachhaltigkeitsthemen des Unternehmens zu ermitteln, zu bewerten und zu priorisieren.",
        inWilma: true
    },
    {
        title: "Strategie",
        description: "Auf Basis der Analyseergebnisse werden strategische ESG-Ziele und Maßnahmen abgeleitet, " +
            "zeitlich geplant und in bestehende Prozesse und Entscheidungsabläufe integriert.",
        inWilma: true
    },
    {
        title: "Datensammlung (KPIs)",
        description: "Hier werden die für die Berichterstattung relevanten Kennzahlen identifiziert und erhoben. " +
            "Die Durchführung von GAP-Analysen ist hierbei sinnvoll. Mit diesen Kennzahlen können Fortschritte gemessen werden",
        inWilma: false
    },
    {
        title: "Berichtserstellung",
        description: "In dieser Phase wird der Nachhaltigkeitsbericht erstellt und gegebenenfalls einer externen Prüfung unterzogen.",
        inWilma: false
    },
    {
        title: "Veröffentlichung",
        description: "Um Transparenz zu schaffen, werden die Ergebnisse und der Bericht an Stakeholder kommuniziert und der Öffentlichkeit zugänglich gemacht.",
        inWilma: false
    },
    {
        title: "Weiterentwicklung",
        description: "Kontinuierliche Bewertung, Verbesserung der Nachhaltigkeitsleistung, Weiterentwicklung der " +
            "Strategie sowie Schulungen, Prozessanpassungen, Monitoring, strategische Verankerung, Kommunikation etc. sind hier zu nennen.",
        inWilma: false
    }
];