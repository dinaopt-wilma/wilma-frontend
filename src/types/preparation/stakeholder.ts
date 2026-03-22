export enum StakeholderCategory {
    INTERNAL = "internal",
    EXTERNAL = "external",
    QUIET = "quiet"
}

export type Stakeholder = {
    id?: number;
    type: string;
    category: StakeholderCategory;
    impact: number;
    interest: number;
    reason: string;
    sort_order?: number;
}