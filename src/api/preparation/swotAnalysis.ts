'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {SwotAnalysisPoint} from "@/types/preparation/swotAnalysisPoint";

const API_URL: string | undefined = process.env.API_URL

export async function createSwotAnalysisPoint(analysis: SwotAnalysisPoint, jwt: string): Promise<SwotAnalysisPoint> {
    const response = await UseFetch(`${API_URL}swot-analysis/`, jwt, {
        method: 'POST',
        body: JSON.stringify(analysis),
    });

    return await response.json();
}

export async function getAllSwotAnalysisPoints(jwt: string): Promise<SwotAnalysisPoint[]> {
    const response = await UseFetch(`${API_URL}swot-analysis/`, jwt, {});

    return await response.json();
}

export async function updateSwotAnalysisPoint(id: number, analysis: SwotAnalysisPoint, jwt: string): Promise<SwotAnalysisPoint> {
    const response = await UseFetch(`${API_URL}swot-analysis/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(analysis),
    });

    return await response.json();
}

export async function deleteSwotAnalysisPoint(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}swot-analysis/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}