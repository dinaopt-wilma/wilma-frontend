'use server'
import {Stakeholder} from '@/types/preparation/stakeholder'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function createStakeholder(stakeholder: Stakeholder, jwt: string): Promise<Result<Stakeholder>> {
    return apiRequest<Stakeholder>(`${API_URL}stakeholders/`, jwt, {
        method: 'POST',
        body: JSON.stringify(stakeholder),
    });
}

export async function getAllStakeholders(jwt: string): Promise<Result<Stakeholder[]>> {
    return apiRequest<Stakeholder[]>(`${API_URL}stakeholders/`, jwt, {
        method: 'GET',
        cache: 'no-store',
    });
}

export async function updateStakeholder(id: number, stakeholder: Stakeholder, jwt: string): Promise<Result<Stakeholder>> {
    return apiRequest<Stakeholder>(`${API_URL}stakeholders/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(stakeholder),
    });
}

export async function deleteStakeholder(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}stakeholders/${id}`, jwt, {
        method: 'DELETE',
    });
}

export async function reorderStakeholders(orderedIds: number[], jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}stakeholders/reorder`, jwt, {
        method: 'PUT',
        body: JSON.stringify({orderedIds}),
    });
}
