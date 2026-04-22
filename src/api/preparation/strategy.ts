'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {StrategyCategory} from "@/types/preparation/strategyCategory";
import {StrategyPoint} from "@/types/preparation/strategyPoint";
import {SmartGoal} from "@/types/preparation/smartGoal";

const API_URL: string | undefined = process.env.API_URL

export async function getStrategyCategories(jwt: string): Promise<StrategyCategory[]> {
    const response = await UseFetch(`${API_URL}strategy/categories/`, jwt, {
        method: 'GET',
    });

    return await response.json();
}

export async function updateStrategyPoint(pointId: number, point: StrategyPoint, jwt: string): Promise<StrategyPoint> {
    const response = await UseFetch(`${API_URL}strategy/points/${pointId}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(point),
    });

    return await response.json();
}

export async function getSmartGoal(jwt: string): Promise<SmartGoal> {
    try {
        const response = await UseFetch(`${API_URL}smart-goals/`, jwt, {
            method: 'GET',
        });

        if (!response.ok) {
            console.error('Failed to fetch smart goals:', response.status);
            return {} as SmartGoal;
        }

        const text = await response.text();
        if (!text) {
            return {} as SmartGoal;
        }
        console.log(text);
        const goals = JSON.parse(text);
        if (Array.isArray(goals) && goals.length > 0) {
            return goals[0];
        }
        return {} as SmartGoal;

    } catch (error) {
        console.error('Error fetching smart goals:', error);
        return {} as SmartGoal;
    }
}

export async function updateSmartGoal(smartGoal: SmartGoal, jwt: string): Promise<SmartGoal> {
    try {
        const response = await UseFetch(`${API_URL}smart-goals/${smartGoal.id}`, jwt, {
            method: 'PUT',
            body: JSON.stringify(smartGoal),
        });

        if (!response.ok) {
            console.error('Failed to update smart goal:', response.status);
            return smartGoal;
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating smart goal:', error);
        return smartGoal;
    }
}
