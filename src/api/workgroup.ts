'use server'
const API_URL: string | undefined = process.env.API_URL

export async function createWorkGroup(workGroup: WorkGroup): Promise<WorkGroup> {
    const response = await fetch(`${API_URL}workgroup/`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(workGroup),
    });

    return await response.json();
}

export async function getAllWorkGroups(): Promise<WorkGroup[]> {
    const response = await fetch(`${API_URL}workgroup/`, {
        mode: 'cors',
    });

    return await response.json();
}

export async function updateWorkGroup(id: number, workGroup: WorkGroup): Promise<WorkGroup> {
    const response = await fetch(`${API_URL}workgroup/${id}`, {
        method: 'PUT',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(workGroup),
    });

    return await response.json();
}

export async function deleteWorkGroup(id: number | undefined): Promise<DeleteResponse> {
    const response = await fetch(`${API_URL}workgroup/${id}`, {
        method: 'DELETE',
        mode: 'cors',
    });

    return await response.json();
}