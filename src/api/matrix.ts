'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {threshold} from "@/types/matrix";
import {getEmptyThreshold} from "@/util/threshold";

const API_URL: string | undefined = process.env.API_URL;

export async function getMatrixValues(jwt: string): Promise<Result<any[]>> {
    return apiRequest<any[]>(`${API_URL}matrix/`, jwt, {
        method: "GET",
    });
}

export async function getThreshold(jwt: string): Promise<Result<threshold>> {
    return apiRequest<threshold>(`${API_URL}matrix/threshold`, jwt, {
        method: "GET",
    });
}

export async function updateThreshold(threshold: threshold, jwt: string): Promise<Result<threshold>> {
    return apiRequest<threshold>(`${API_URL}matrix/threshold`, jwt, {
        method: "PUT",
        body: JSON.stringify(threshold),
    });
}

export async function resetThreshold(jwt: string): Promise<Result<threshold>> {
    return updateThreshold(getEmptyThreshold(), jwt);
}
