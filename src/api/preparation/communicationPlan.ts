'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createCommunicationPlan(plan: CommunicationPlan, jwt: string): Promise<CommunicationPlan> {
    const response = await UseFetch(`${API_URL}communication-plan/`, jwt, {
        method: 'POST',
        body: JSON.stringify(plan),
    });

    return await response.json();
}

export async function getAllCommunicationPlans(jwt: string): Promise<CommunicationPlan[]> {
    const response = await UseFetch(`${API_URL}communication-plan/`, jwt, {});

    return await response.json();
}

export async function updateCommunicationPlan(id: number, plan: CommunicationPlan, jwt: string): Promise<CommunicationPlan> {
    const response = await UseFetch(`${API_URL}communication-plan/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(plan),
    });

    return await response.json();
}

export async function deleteCommunicationPlan(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}communication-plan/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}

export async function reorderCommunicationPlans(orderedIds: number[], jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}communication-plan/reorder`, jwt, {
        method: 'PUT',
        body: JSON.stringify({orderedIds}),
    });

    if (!response.ok) {
        throw new Error("Reorder failed");
    }
}