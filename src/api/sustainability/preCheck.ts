'use server'
import {PreCheckQuestion} from "@/types/sustainability/preCheck";
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getPreCheck(jwt: string): Promise<Result<PreCheckQuestion[]>> {
    return apiRequest<PreCheckQuestion[]>(`${API_URL}pre-check/`, jwt, {
        method: "GET"
    });
}

export async function updatePreCheck(preCheck: PreCheckQuestion, jwt: string): Promise<Result<PreCheckQuestion>> {
    return apiRequest<PreCheckQuestion>(`${API_URL}pre-check/${preCheck.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(preCheck),
    });
}