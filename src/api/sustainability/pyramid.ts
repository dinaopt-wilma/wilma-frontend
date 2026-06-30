'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {Pyramid} from "@/types/sustainability/pyramid";

const API_URL: string | undefined = process.env.API_URL

export async function getPyramid(jwt: string): Promise<Pyramid[]> {
    const response = await UseFetch(`${API_URL}pyramid/`, jwt, {
        method: "GET"
    });

    return await response.json();
}

export async function updatePyramid(pyramid: Pyramid, jwt: string): Promise<Pyramid> {
    const response = await UseFetch(`${API_URL}pyramid/${pyramid.id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(pyramid),
    });

    return await response.json();
}