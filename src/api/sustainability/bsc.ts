'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {BalancedScorecard} from "@/types/sustainability/bsc";

const API_URL: string | undefined = process.env.API_URL

export async function createBSC(bsc: BalancedScorecard, jwt: string): Promise<Result<BalancedScorecard>> {
    return apiRequest<BalancedScorecard>(`${API_URL}balanced-scorecard/`, jwt, {
        method: 'POST',
        body: JSON.stringify(bsc),
    });
}

export async function getAllBSC(jwt: string): Promise<Result<BalancedScorecard[]>> {
    return apiRequest<BalancedScorecard[]>(`${API_URL}balanced-scorecard/`, jwt, {});
}

export async function updateBSC(id: number, bsc: BalancedScorecard, jwt: string): Promise<Result<BalancedScorecard>> {
    return apiRequest<BalancedScorecard>(`${API_URL}balanced-scorecard/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(bsc),
    });
}

export async function deleteBSC(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}balanced-scorecard/${id}`, jwt, {
        method: 'DELETE',
    });
}
