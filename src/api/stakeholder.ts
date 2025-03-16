'use server'
import { Stakeholder } from '@/types/stakeholder'
const API_URL: string | undefined = process.env.API_URL

export async function createStakeholder(stakeholder: Stakeholder): Promise<Stakeholder> {
    try {
        const response = await fetch(`${API_URL}stakeholder/`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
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

export async function getAllStakeholders(): Promise<Stakeholder[]> {
    const response = await fetch(`${API_URL}stakeholder/`, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',  // Add this to prevent caching
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch stakeholders: ${response.status}`);
    }

    return await response.json();
}

export async function updateStakeholder(id: number, stakeholder: Stakeholder): Promise<Stakeholder> {
    const response = await fetch(`${API_URL}stakeholder/${id}`, {
        method: 'PUT',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(stakeholder),
    });

    if (!response.ok) {
        throw new Error(`Failed to update stakeholder: ${response.status}`);
    }

    return await response.json();
}

export async function deleteStakeholder(id: number): Promise<any> {
    const response = await fetch(`${API_URL}stakeholder/${id}`, {
        method: 'DELETE',
        mode: 'cors',
    });

    if (!response.ok) {
        throw new Error(`Failed to delete stakeholder: ${response.status}`);
    }

    return await response.json();
}