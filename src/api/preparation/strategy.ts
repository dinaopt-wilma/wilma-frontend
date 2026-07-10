'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {StrategyCategory} from "@/types/preparation/strategyCategory";
import {StrategyPoint} from "@/types/preparation/strategyPoint";
import {SmartGoal} from "@/types/preparation/smartGoal";

const API_URL: string | undefined = process.env.API_URL

export async function getStrategyCategories(jwt: string): Promise<Result<StrategyCategory[]>> {
    return apiRequest<StrategyCategory[]>(`${API_URL}strategy/categories/`, jwt, {
        method: 'GET',
    });
}

export async function updateStrategyPoint(pointId: number, point: StrategyPoint, jwt: string): Promise<Result<StrategyPoint>> {
    return apiRequest<StrategyPoint>(`${API_URL}strategy/points/${pointId}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(point),
    });
}

export async function getSmartGoal(jwt: string): Promise<Result<SmartGoal>> {
    const res = await apiRequest<SmartGoal[]>(`${API_URL}smart-goals/`, jwt, {
        method: 'GET',
    });
    if (!res.ok) return res;
    return {ok: true, data: res.data?.[0] ?? {} as SmartGoal};
}

export async function updateSmartGoal(smartGoal: SmartGoal, jwt: string): Promise<Result<SmartGoal>> {
    return apiRequest<SmartGoal>(`${API_URL}smart-goals/${smartGoal.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(smartGoal),
    });
}
