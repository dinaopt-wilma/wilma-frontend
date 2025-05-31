'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function createWorkGroup(workGroup: WorkGroup, jwt: string): Promise<WorkGroup> {
    const response = await UseFetch(`${API_URL}workgroup/`, jwt, {
        method: 'POST',
        body: JSON.stringify(workGroup),
    });

    return await response.json();
}

export async function getAllWorkGroups(jwt: string): Promise<WorkGroup[]> {
    const response = await UseFetch(`${API_URL}workgroup/`, jwt, {});

    return await response.json();
}

export async function updateWorkGroup(id: number, workGroup: WorkGroup, jwt: string): Promise<WorkGroup> {
    const response = await UseFetch(`${API_URL}workgroup/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(workGroup),
    });

    return await response.json();
}

export async function deleteWorkGroup(id: number | undefined, jwt: string): Promise<DeleteResponse> {
    const response = await UseFetch(`${API_URL}workgroup/${id}`, jwt, {
        method: 'DELETE',
    });

    return await response.json();
}