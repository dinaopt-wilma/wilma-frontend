export enum SwotStrategyType {
    SO = "SO",
    WO = "WO",
    ST = "ST",
    WT = "WT"
}

export type SwotAnalysisPoint = {
    id?: number;
    description: string;
    strategy_type: SwotStrategyType;
}