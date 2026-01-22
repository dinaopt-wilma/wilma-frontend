'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createCorporateAnalysis(analysis: CorporateAnalysis, jwt: string): Promise<CorporateAnalysis> {
    const response = await UseFetch(`${API_URL}corporate-analyses/`, jwt, {
        method: 'POST',
        body: JSON.stringify(analysis),
    });

    return await response.json();
}

export async function getAllCorporateAnalyses(jwt: string): Promise<CorporateAnalysis[]> {
    const response = await UseFetch(`${API_URL}corporate-analyses/`, jwt, {});

    return await response.json();
}

export async function updateCorporateAnalysis(id: number, analysis: CorporateAnalysis, jwt: string): Promise<CorporateAnalysis> {
    const response = await UseFetch(`${API_URL}corporate-analyses/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(analysis),
    });

    return await response.json();
}

export async function deleteCorporateAnalysis(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}corporate-analyses/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}