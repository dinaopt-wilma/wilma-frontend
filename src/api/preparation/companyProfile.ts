'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function getCompanyProfile(jwt: string): Promise<CompanyProfile> {
    const response = await UseFetch(`${API_URL}company-profile/`, jwt, {});

    return await response.json();
}

export async function updateCompanyProfile(companyProfile: CompanyProfile, jwt: string): Promise<CompanyProfile> {
    const response = await UseFetch(`${API_URL}company-profile/`, jwt, {
        method: 'PUT',
        body: JSON.stringify(companyProfile),
    });

    return await response.json();
}