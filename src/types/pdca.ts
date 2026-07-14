export enum PDCAPhase {
    PLAN = "PLAN",
    DO = "DO",
    CHECK = "CHECK",
    ACT = "ACT",
}

export type PDCAEntry = {
    id: number;
    sector: PDCAPhase;
    text: string;
}