'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createWorkGroup(workGroup: WorkGroup, jwt: string): Promise<WorkGroup> {
    const response = await UseFetch(`${API_URL}workgroups/`, jwt, {
        method: 'POST',
        body: JSON.stringify(workGroup),
    });

    return await response.json();
}

export async function getAllWorkGroups(jwt: string): Promise<WorkGroup[]> {
    const response = await UseFetch(`${API_URL}workgroups/`, jwt, {});

    return await response.json();
}

export async function updateWorkGroup(id: number, workGroup: WorkGroup, jwt: string): Promise<WorkGroup> {
    const response = await UseFetch(`${API_URL}workgroups/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(workGroup),
    });

    return await response.json();
}

export async function deleteWorkGroup(id: number, jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}workgroups/${id}`, jwt, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error("Delete failed");
    }
}

export async function reorderWorkgroups(orderedIds: number[], jwt: string): Promise<void> {
    const response = await UseFetch(`${API_URL}workgroups/reorder`, jwt, {
        method: 'PUT',
        body: JSON.stringify({orderedIds}),
    });

    if (!response.ok) {
        throw new Error("Reorder failed");
    }
}