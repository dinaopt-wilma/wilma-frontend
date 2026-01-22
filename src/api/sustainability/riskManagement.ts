'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function getAllRiskManagements(jwt: string): Promise<RiskDetail[]> {
    const response = await UseFetch(`${API_URL}risk-details/`, jwt, {});

    return await response.json();
}

export async function updateRiskManagement(id: number, risk: RiskDetail, jwt: string): Promise<RiskDetail> {
    const response = await UseFetch(`${API_URL}risk-details/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(risk),
    });

    return await response.json();
}