'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

// CompanyProfile API functions
export async function createCompanyProfile(companyProfile: CompanyProfile, jwt: string): Promise<CompanyProfile> {
    const response = await UseFetch(`${API_URL}companyprofile/`, jwt, {
        method: 'POST',
        body: JSON.stringify(companyProfile),
    });

    return await response.json();
}

export async function getCompanyProfile(jwt: string): Promise<CompanyProfile> {
    const response = await UseFetch(`${API_URL}companyprofile/`, jwt, {});

    return await response.json();
}

export async function updateCompanyProfile(companyProfile: CompanyProfile, jwt: string): Promise<CompanyProfile> {
    const response = await UseFetch(`${API_URL}companyprofile/`, jwt, {
        method: 'PUT',
        body: JSON.stringify(companyProfile),
    });

    return await response.json();
}

export async function deleteCompanyProfile(jwt: string): Promise<DeleteResponse> {
    const response = await UseFetch(`${API_URL}companyprofile/`, jwt, {
        method: 'DELETE'
    });

    return await response.json();
}