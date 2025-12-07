import {StrategyPoint} from "@/types/preparation/strategyPoint";

export type StrategyCategory = {
    id: number;
    name: string;
    strategy_points: StrategyPoint[];
}