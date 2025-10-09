'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {StrategyCategory} from "@/types/preparation/strategyCategory";
import {StrategyPoint} from "@/types/preparation/strategyPoint";

const API_URL: string | undefined = process.env.API_URL

export async function getStrategyCategories(jwt: string): Promise<StrategyCategory[]> {
    const response = await UseFetch(`${API_URL}strategy/categories/`, jwt, {
        method: 'GET',
    });

    return await response.json();
}

export async function updateStrategyPoint(categoryId: number, pointId: number, point: StrategyPoint, jwt: string): Promise<StrategyPoint> {
    const response = await UseFetch(`${API_URL}strategy/categories/${categoryId}/points/${pointId}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(point),
    });

    return await response.json();
}