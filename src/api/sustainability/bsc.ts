'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {BalancedScorecard} from "@/types/sustainability/bsc";

const API_URL: string | undefined = process.env.API_URL

export async function createBSC(bsc: BalancedScorecard, jwt: string): Promise<BalancedScorecard> {
    const response = await UseFetch(`${API_URL}balanced-scorecard/`, jwt, {
        method: 'POST',
        body: JSON.stringify(bsc),
    });

    return await response.json();
}

export async function getAllBSC(jwt: string): Promise<BalancedScorecard[]> {
    const response = await UseFetch(`${API_URL}balanced-scorecard/`, jwt, {});

    return await response.json();
}

export async function updateBSC(id: number, bsc: BalancedScorecard, jwt: string): Promise<BalancedScorecard> {
    const response = await UseFetch(`${API_URL}balanced-scorecard/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(bsc),
    });

    return await response.json();
}

export async function deleteBSC(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}balanced-scorecard/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}