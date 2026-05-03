'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {PDCAEntry} from "@/types/pdca";

const API_URL: string | undefined = process.env.API_URL

export async function getPDCA(jwt: string): Promise<PDCAEntry[]> {
    const response = await UseFetch(`${API_URL}pdca/`, jwt, {
        method: "GET"
    });

    return await response.json();
}

export async function updatePDCA(pdca: PDCAEntry, jwt: string): Promise<PDCAEntry> {
    const response = await UseFetch(`${API_URL}pdca/${pdca.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(pdca),
    });

    return await response.json();
}