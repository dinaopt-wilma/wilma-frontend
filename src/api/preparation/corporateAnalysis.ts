'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {InternalStrength, InternalWeakness} from "@/types/preparation/corporateAnalysis";

const API_URL: string | undefined = process.env.API_URL

export async function createInternalStrengths(strength: InternalStrength, jwt: string): Promise<Result<InternalStrength>> {
    return apiRequest<InternalStrength>(`${API_URL}internal-strengths/`, jwt, {
        method: 'POST',
        body: JSON.stringify(strength),
    });
}

export async function getAllInternalStrengths(jwt: string): Promise<Result<InternalStrength[]>> {
    return apiRequest<InternalStrength[]>(`${API_URL}internal-strengths/`, jwt, {});
}

export async function updateInternalStrengths(id: number, strength: InternalStrength, jwt: string): Promise<Result<InternalStrength>> {
    return apiRequest<InternalStrength>(`${API_URL}internal-strengths/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(strength),
    });
}

export async function deleteInternalStrengths(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}internal-strengths/${id}`, jwt, {
        method: 'DELETE',
    });
}

export async function createInternalWeakness(weakness: InternalWeakness, jwt: string): Promise<Result<InternalWeakness>> {
    return apiRequest<InternalWeakness>(`${API_URL}internal-weaknesses/`, jwt, {
        method: 'POST',
        body: JSON.stringify(weakness),
    });
}

export async function getAllInternalWeaknesses(jwt: string): Promise<Result<InternalWeakness[]>> {
    return apiRequest<InternalWeakness[]>(`${API_URL}internal-weaknesses/`, jwt, {});
}

export async function updateInternalWeakness(id: number, weakness: InternalWeakness, jwt: string): Promise<Result<InternalWeakness>> {
    return apiRequest<InternalWeakness>(`${API_URL}internal-weaknesses/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(weakness),
    });
}

export async function deleteInternalWeakness(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}internal-weaknesses/${id}`, jwt, {
        method: 'DELETE',
    });
}
