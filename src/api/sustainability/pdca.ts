'use server'
import {PDCAEntry} from "@/types/pdca";
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getPDCA(jwt: string): Promise<Result<PDCAEntry[]>> {
    return apiRequest<PDCAEntry[]>(`${API_URL}pdca/`, jwt, {
        method: "GET"
    });
}

export async function updatePDCA(pdca: PDCAEntry, jwt: string): Promise<Result<PDCAEntry>> {
    return apiRequest<PDCAEntry>(`${API_URL}pdca/${pdca.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(pdca),
    });
}