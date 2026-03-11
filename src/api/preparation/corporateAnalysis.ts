'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {InternalStrength, InternalWeakness} from "@/types/preparation/corporateAnalysis";

const API_URL: string | undefined = process.env.API_URL

export async function createInternalStrengths(strength: InternalStrength, jwt: string): Promise<InternalStrength> {
    const response = await UseFetch(`${API_URL}internal-strengths/`, jwt, {
        method: 'POST',
        body: JSON.stringify(strength),
    });

    return await response.json();
}

export async function getAllInternalStrengths(jwt: string): Promise<InternalStrength[]> {
    const response = await UseFetch(`${API_URL}internal-strengths/`, jwt, {});

    return await response.json();
}

export async function updateInternalStrengths(id: number, strength: InternalStrength, jwt: string): Promise<InternalStrength> {
    const response = await UseFetch(`${API_URL}internal-strengths/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(strength),
    });

    return await response.json();
}

export async function deleteInternalStrengths(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}internal-strengths/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}

export async function createInternalWeakness(weakness: InternalWeakness, jwt: string): Promise<InternalWeakness> {
    const response = await UseFetch(`${API_URL}internal-weaknesses/`, jwt, {
        method: 'POST',
        body: JSON.stringify(weakness),
    });

    return await response.json();
}

export async function getAllInternalWeaknesses(jwt: string): Promise<InternalWeakness[]> {
    const response = await UseFetch(`${API_URL}internal-weaknesses/`, jwt, {});

    return await response.json();
}

export async function updateInternalWeakness(id: number, weakness: InternalWeakness, jwt: string): Promise<InternalWeakness> {
    const response = await UseFetch(`${API_URL}internal-weaknesses/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(weakness),
    });

    return await response.json();
}

export async function deleteInternalWeakness(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}internal-weaknesses/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}