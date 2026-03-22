'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {ExternalChance, ExternalRisk} from "@/types/preparation/environmentAnalysis";

const API_URL: string | undefined = process.env.API_URL

export async function createExternalChance(chance: ExternalChance, jwt: string): Promise<ExternalChance> {
    const response = await UseFetch(`${API_URL}external-chances/`, jwt, {
        method: 'POST',
        body: JSON.stringify(chance),
    });

    return await response.json();
}

export async function getAllExternalChances(jwt: string): Promise<ExternalChance[]> {
    const response = await UseFetch(`${API_URL}external-chances/`, jwt, {});

    return await response.json();
}

export async function updateExternalChance(id: number, chance: ExternalChance, jwt: string): Promise<ExternalChance> {
    const response = await UseFetch(`${API_URL}external-chances/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(chance),
    });

    return await response.json();
}

export async function deleteExternalChance(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}external-chances/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}

export async function createExternalRisk(risk: ExternalRisk, jwt: string): Promise<ExternalRisk> {
    const response = await UseFetch(`${API_URL}external-risks/`, jwt, {
        method: 'POST',
        body: JSON.stringify(risk),
    });

    return await response.json();
}

export async function getAllExternalRisks(jwt: string): Promise<ExternalRisk[]> {
    const response = await UseFetch(`${API_URL}external-risks/`, jwt, {});

    return await response.json();
}

export async function updateExternalRisk(id: number, risk: ExternalRisk, jwt: string): Promise<ExternalRisk> {
    const response = await UseFetch(`${API_URL}external-risks/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(risk),
    });

    return await response.json();
}

export async function deleteExternalRisk(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}external-risks/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}