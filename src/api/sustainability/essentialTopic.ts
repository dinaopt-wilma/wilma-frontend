'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function getAllEssentialTopics(jwt: string): Promise<EssentialTopic[]> {
    const response = await UseFetch(`${API_URL}essential-topics/`, jwt, {});

    return await response.json();
}

export async function updateEssentialTopic(id: number, topic: EssentialTopic, jwt: string): Promise<EssentialTopic> {
    const response = await UseFetch(`${API_URL}essential-topics/${id}`, jwt, {
        method: 'PUT',
        body: JSON.stringify(topic),
    });

    return await response.json();
}