'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getCompanyProfile(jwt: string): Promise<Result<CompanyProfile>> {
    return apiRequest<CompanyProfile>(`${API_URL}company-profile/`, jwt, {});
}

export async function updateCompanyProfile(companyProfile: CompanyProfile, jwt: string): Promise<Result<CompanyProfile>> {
    return apiRequest<CompanyProfile>(`${API_URL}company-profile/`, jwt, {
        method: 'PUT',
        body: JSON.stringify(companyProfile),
    });
}