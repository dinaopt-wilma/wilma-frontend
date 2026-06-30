export enum PreCheckAnswerOption {
    EMPTY = "EMPTY",
    NOT_RECORDED = "NOT_RECORDED",
    PARTIALLY_RECORDED = "PARTIALLY_RECORDED",
    FULLY_RECORDED = "FULLY_RECORDED",
}

export enum PreCheckSection {
    GENERAL = "GENERAL",
    ENVIRONMENT = "ENVIRONMENT",
    SOCIAL = "SOCIAL",
    GOVERNANCE = "GOVERNANCE",
}

export interface PreCheckQuestion {
    id: number;
    section: PreCheckSection;
    title: string;
    question: string;
    answer: PreCheckAnswerOption;
    helpText: string;
}