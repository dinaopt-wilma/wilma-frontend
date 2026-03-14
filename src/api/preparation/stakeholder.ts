'use server'
import {Stakeholder} from '@/types/preparation/stakeholder'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createStakeholder(stakeholder: Stakeholder, jwt: string): Promise<Stakeholder> {
    const response = await UseFetch(`${API_URL}stakeholders/`, jwt, {
        method: 'POST',
        body: JSON.stringify(stakeholder),
    });

    if (!response.ok) {
        throw new Error(`Server responded with ${response.status}: ${await response.text()}`);
    }

    return await response.json();
}

export async function getAllStakeholders(jwt: string): Promise<Stakeholder[]> {
    const response = await UseFetch(`${API_URL}stakeholders/`, jwt, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch stakeholders: ${response.status}`);
    }

    return await response.json();
}

export async function updateStakeholder(id: number, stakeholder: Stakeholder, jwt: string): Promise<Stakeholder> {
    const response = await UseFetch(`${API_URL}stakeholders/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(stakeholder),
    });

    if (!response.ok) {
        throw new Error(`Failed to update stakeholder: ${response.status}`);
    }

    return await response.json();
}

export async function deleteStakeholder(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}stakeholders/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error(`Failed to delete stakeholder: ${response.status}`);
    }
}

export async function reorderStakeholders(orderedIds: number[], jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}stakeholders/reorder`, jwt, {
        method: 'PUT',
        body: JSON.stringify({orderedIds}),
    });

    if (!response.ok) {
        throw new Error("Reorder failed");
    }
}