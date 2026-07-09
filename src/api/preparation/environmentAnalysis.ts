'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {ExternalChance, ExternalRisk} from "@/types/preparation/environmentAnalysis";

const API_URL: string | undefined = process.env.API_URL

export async function createExternalChance(chance: ExternalChance, jwt: string): Promise<Result<ExternalChance>> {
    return apiRequest<ExternalChance>(`${API_URL}external-chances/`, jwt, {
        method: 'POST',
        body: JSON.stringify(chance),
    });
}

export async function getAllExternalChances(jwt: string): Promise<Result<ExternalChance[]>> {
    return apiRequest<ExternalChance[]>(`${API_URL}external-chances/`, jwt, {});
}

export async function updateExternalChance(id: number, chance: ExternalChance, jwt: string): Promise<Result<ExternalChance>> {
    return apiRequest<ExternalChance>(`${API_URL}external-chances/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(chance),
    });
}

export async function deleteExternalChance(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}external-chances/${id}`, jwt, {
        method: 'DELETE',
    });
}

export async function createExternalRisk(risk: ExternalRisk, jwt: string): Promise<Result<ExternalRisk>> {
    return apiRequest<ExternalRisk>(`${API_URL}external-risks/`, jwt, {
        method: 'POST',
        body: JSON.stringify(risk),
    });
}

export async function getAllExternalRisks(jwt: string): Promise<Result<ExternalRisk[]>> {
    return apiRequest<ExternalRisk[]>(`${API_URL}external-risks/`, jwt, {});
}

export async function updateExternalRisk(id: number, risk: ExternalRisk, jwt: string): Promise<Result<ExternalRisk>> {
    return apiRequest<ExternalRisk>(`${API_URL}external-risks/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(risk),
    });
}

export async function deleteExternalRisk(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}external-risks/${id}`, jwt, {
        method: 'DELETE',
    });
}
