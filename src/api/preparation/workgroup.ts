'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function createWorkGroup(workGroup: WorkGroup, jwt: string): Promise<Result<WorkGroup>> {
    return apiRequest<WorkGroup>(`${API_URL}workgroups/`, jwt, {
        method: 'POST',
        body: JSON.stringify(workGroup),
    });
}

export async function getAllWorkGroups(jwt: string): Promise<Result<WorkGroup[]>> {
    return apiRequest<WorkGroup[]>(`${API_URL}workgroups/`, jwt, {});
}

export async function updateWorkGroup(id: number, workGroup: WorkGroup, jwt: string): Promise<Result<WorkGroup>> {
    return apiRequest<WorkGroup>(`${API_URL}workgroups/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(workGroup),
    });
}

export async function deleteWorkGroup(id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}workgroups/${id}`, jwt, {
        method: 'DELETE',
    });
}

export async function reorderWorkgroups(orderedIds: number[], jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}workgroups/reorder`, jwt, {
        method: 'PUT',
        body: JSON.stringify({orderedIds}),
    });
}
