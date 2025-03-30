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

export async function getCompanyProfile(): Promise<CompanyProfile> {
    const response = await fetch(`${API_URL}companyprofile/`, {
        mode: 'cors',
    });

    return await response.json();
}

export async function updateCompanyProfile(companyProfile: CompanyProfile): Promise<CompanyProfile> {
    const response = await fetch(`${API_URL}companyprofile/`, {
        method: 'PUT',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(companyProfile),
    });

    return await response.json();
}

export async function deleteCompanyProfile(): Promise<DeleteResponse> {
    const response = await fetch(`${API_URL}companyprofile/`, {
        method: 'DELETE',
        mode: 'cors',
    });

    return await response.json();
}