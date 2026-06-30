'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {PreCheckQuestion} from "@/types/sustainability/preCheck";

const API_URL: string | undefined = process.env.API_URL

export async function getPreCheck(jwt: string): Promise<PreCheckQuestion[]> {
    const response = await UseFetch(`${API_URL}pre-check/`, jwt, {
        method: "GET"
    });

    return await response.json();
}

export async function updatePreCheck(preCheck: PreCheckQuestion, jwt: string): Promise<PreCheckQuestion> {
    const response = await UseFetch(`${API_URL}pre-check/${preCheck.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(preCheck),
    });

    return await response.json();
}