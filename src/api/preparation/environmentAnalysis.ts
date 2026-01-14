'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createEnvironmentAnalysis(analysis: EnvironmentAnalysis, jwt: string): Promise<EnvironmentAnalysis> {
    const response = await UseFetch(`${API_URL}environmental-analyses/`, jwt, {
        method: 'POST',
        body: JSON.stringify(analysis),
    });

    return await response.json();
}

export async function getAllEnvironmentAnalyses(jwt: string): Promise<EnvironmentAnalysis[]> {
    const response = await UseFetch(`${API_URL}environmental-analyses/`, jwt, {});

    return await response.json();
}

export async function updateEnvironmentAnalysis(id: number, analysis: EnvironmentAnalysis, jwt: string): Promise<EnvironmentAnalysis> {
    const response = await UseFetch(`${API_URL}environmental-analyses/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(analysis),
    });

    return await response.json();
}

export async function deleteEnvironmentAnalysis(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}environmental-analyses/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}