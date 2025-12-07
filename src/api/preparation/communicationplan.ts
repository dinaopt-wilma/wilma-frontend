'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createCommunicationPlan(plan: CommunicationPlan, jwt: string): Promise<CommunicationPlan> {
    const response = await UseFetch(`${API_URL}communicationplan/`, jwt, {
        method: 'POST',
        body: JSON.stringify(plan),
    });

    return await response.json();
}

export async function getAllCommunicationPlans(jwt: string): Promise<CommunicationPlan[]> {
    const response = await UseFetch(`${API_URL}communicationplan/`, jwt, {});

    return await response.json();
}

export async function updateCommunicationPlan(id: number, plan: CommunicationPlan, jwt: string): Promise<CommunicationPlan> {
    const response = await UseFetch(`${API_URL}communicationplan/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(plan),
    });

    return await response.json();
}

export async function deleteCommunicationPlan(id: number, jwt: string): Promise<DeleteResponse> {
    const response = await UseFetch(`${API_URL}communicationplan/${id}`, jwt, {
        method: 'DELETE',
    });

    return await response.json();
}