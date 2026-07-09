'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function getAllEssentialTopics(jwt: string): Promise<Result<EssentialTopic[]>> {
    return apiRequest<EssentialTopic[]>(`${API_URL}essential-topics/`, jwt, {});
}

export async function updateEssentialTopic(id: number, topic: EssentialTopic, jwt: string): Promise<Result<EssentialTopic>> {
    return apiRequest<EssentialTopic>(`${API_URL}essential-topics/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(topic),
    });
}