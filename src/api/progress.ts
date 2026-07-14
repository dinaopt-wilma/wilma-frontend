'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getProgress(link: string, jwt: string): Promise<Result<progress>> {
    return apiRequest<progress>(`${API_URL}progress/${link}`, jwt, {});
}
