export enum BSCPerspective {
    CUSTOMER = "CUSTOMER",
    FINANCE = "FINANCE",
    PROCESS = "PROCESS",
    EMPLOYEE = "EMPLOYEE"
}

export type BalancedScorecard = {
    id?: number;
    perspective: BSCPerspective;
    goal: string;
    indicator: string;
    requirement: string;
    action: string;
}