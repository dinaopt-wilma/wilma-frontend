'use server'
const API_URL: string | undefined = process.env.API_URL

// CompanyProfile API functions
export async function createCompanyProfile(companyProfile: CompanyProfile): Promise<CompanyProfile> {
    const response = await fetch(`${API_URL}companyprofile/`, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(companyProfile),
    });

    return await response.json();
}

export async function getCompanyProfile(id: number): Promise<CompanyProfile> {
    const response = await fetch(`${API_URL}companyprofile/${id}`, {
        mode: 'cors',
    });

    return await response.json();
}

export async function updateCompanyProfile(id: number, companyProfile: CompanyProfile): Promise<CompanyProfile> {
    const response = await fetch(`${API_URL}companyprofile/${id}`, {
        method: 'PUT',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(companyProfile),
    });

    return await response.json();
}

export async function deleteCompanyProfile(id: number): Promise<DeleteResponse> {
    const response = await fetch(`${API_URL}companyprofile/${id}`, {
        method: 'DELETE',
        mode: 'cors',
    });

    return await response.json();
}