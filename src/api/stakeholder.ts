'use server'
import { Stakeholder } from '@/types/stakeholder'
import {UseFetch} from "@/api/util/fetchWrapper";
const API_URL: string | undefined = process.env.API_URL

export async function createStakeholder(stakeholder: Stakeholder, jwt: string): Promise<Stakeholder> {
    try {
        const response = await UseFetch(`${API_URL}stakeholder/`, jwt, {
            method: 'POST',
            body: JSON.stringify(stakeholder),
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}: ${await response.text()}`);
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        } else {
            throw new Error(`Expected JSON response, got ${contentType}`);
        }
    } catch (error) {
        console.error('Error creating stakeholder:', error);
        throw error;
    }
}

export async function getAllStakeholders(jwt: string): Promise<Stakeholder[]> {
    const response = await UseFetch(`${API_URL}stakeholder/`, jwt, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',  // Add this to prevent caching
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch stakeholders: ${response.status}`);
    }

    return await response.json();
}

export async function updateStakeholder(id: number, stakeholder: Stakeholder, jwt: string): Promise<Stakeholder> {
    const response = await UseFetch(`${API_URL}stakeholder/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(stakeholder),
    });

    if (!response.ok) {
        throw new Error(`Failed to update stakeholder: ${response.status}`);
    }

    return await response.json();
}

export async function deleteStakeholder(id: number, jwt: string): Promise<any> {
    const response = await UseFetch(`${API_URL}stakeholder/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error(`Failed to delete stakeholder: ${response.status}`);
    }

    return await response.json();
}