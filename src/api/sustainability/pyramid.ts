'use server'
import {Pyramid} from "@/types/sustainability/pyramid";
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getPyramid(jwt: string): Promise<Result<Pyramid[]>> {
    return apiRequest<Pyramid[]>(`${API_URL}pyramid/`, jwt, {
        method: "GET"
    });
}

export async function updatePyramid(pyramid: Pyramid, jwt: string): Promise<Result<Pyramid>> {
    return apiRequest<Pyramid>(`${API_URL}pyramid/${pyramid.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(pyramid),
    });
}