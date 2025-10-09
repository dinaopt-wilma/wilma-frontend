export type StrategyPoint = {
    id: number;
    name: string;
    description: string;
    is_done: boolean;
    comment: string;
    category_id: number;
    parent_id?: number;
    sub_points?: StrategyPoint[];
}