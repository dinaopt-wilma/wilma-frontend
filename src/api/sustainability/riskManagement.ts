'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getRiskDetails(jwt: string): Promise<Result<RiskDetail[]>> {
    return apiRequest<RiskDetail[]>(`${API_URL}risk-details/`, jwt, {});
}

export async function updateRiskDetail(id: number, risk: RiskDetail, jwt: string): Promise<Result<RiskDetail>> {
    return apiRequest<RiskDetail>(`${API_URL}risk-details/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(risk),
    });
}