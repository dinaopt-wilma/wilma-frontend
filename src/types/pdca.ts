export enum PDCAPhase {
    PLAN = "PLAN",
    DO = "DO",
    CHECK = "CHECK",
    ACT = "ACT",
}

export type PDCAEntry = {
    id: number;
    phase: PDCAPhase;
    text: string;
}