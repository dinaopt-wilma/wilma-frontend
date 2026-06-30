export enum PyramidSection {
    MISSION_STATEMENT = "MISSION_STATEMENT",
    VISION = "VISION",
    MISSION = "MISSION",
    VALUES = "VALUES",
    STRATEGY = "STRATEGY",
    OPERATIONAL_GOALS = "OPERATIONAL_GOALS",
    ACTION_PLANS = "ACTION_PLANS"
}

const pyramidSectionLabels: Record<PyramidSection, string> = {
    [PyramidSection.MISSION_STATEMENT]: "Leitbild",
    [PyramidSection.VISION]: "Vision",
    [PyramidSection.MISSION]: "Mission",
    [PyramidSection.VALUES]: "Werte",
    [PyramidSection.STRATEGY]: "Strategie",
    [PyramidSection.OPERATIONAL_GOALS]: "Operative Ziele",
    [PyramidSection.ACTION_PLANS]: "Maßnahmenpläne",
};

export function translatePyramidSection(section: PyramidSection): string {
    return pyramidSectionLabels[section];
}

export type Pyramid = {
    id: number;
    section: PyramidSection;
    text: string;
}