'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {SwotAnalysisPoint} from "@/types/preparation/swotAnalysisPoint";

const API_URL: string | undefined = process.env.API_URL

export async function createSwotAnalysisPoint(analysis: SwotAnalysisPoint, jwt: string): Promise<Result<SwotAnalysisPoint>> {
    return apiRequest<SwotAnalysisPoint>(`${API_URL}swot-analysis/`, jwt, {
        method: 'POST',
        body: JSON.stringify(analysis),
    });
}

export async function getAllSwotAnalysisPoints(jwt: string): Promise<Result<SwotAnalysisPoint[]>> {
    return apiRequest<SwotAnalysisPoint[]>(`${API_URL}swot-analysis/`, jwt, {});
}

export async function updateSwotAnalysisPoint(id: number, analysis: SwotAnalysisPoint, jwt: string): Promise<Result<SwotAnalysisPoint>> {
    return apiRequest<SwotAnalysisPoint>(`${API_URL}swot-analysis/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(analysis),
    });
}

export async function deleteSwotAnalysisPoint(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}swot-analysis/${id}`, jwt, {
        method: 'DELETE',
    });
}