'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function createCommunicationPlan(plan: CommunicationPlan, jwt: string): Promise<Result<CommunicationPlan>> {
    return apiRequest<CommunicationPlan>(`${API_URL}communication-plan/`, jwt, {
        method: 'POST',
        body: JSON.stringify(plan),
    });
}

export async function getAllCommunicationPlans(jwt: string): Promise<Result<CommunicationPlan[]>> {
    return apiRequest<CommunicationPlan[]>(`${API_URL}communication-plan/`, jwt, {});
}

export async function updateCommunicationPlan(id: number, plan: CommunicationPlan, jwt: string): Promise<Result<CommunicationPlan>> {
    return apiRequest<CommunicationPlan>(`${API_URL}communication-plan/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(plan),
    });
}

export async function deleteCommunicationPlan(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}communication-plan/${id}`, jwt, {
        method: 'DELETE',
    });
}

export async function reorderCommunicationPlans(orderedIds: number[], jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}communication-plan/reorder`, jwt, {
        method: 'PUT',
        body: JSON.stringify({orderedIds}),
    });
}
