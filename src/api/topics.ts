'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {topic, full_topic, chosen_type} from "@/types/topic";

const API_URL: string | undefined = process.env.API_URL

/**
 * Sends an updated sub topic to the API. If successful, the update should be saved permanently.
 *
 * @param full_topic The updated topic
 * @param jwt
 * @returns {Promise<Result<any>>} The server's response
 */
export async function putFullTopic(full_topic: full_topic, jwt: string): Promise<Result<any>> {
    return apiRequest<any>(`${API_URL}topics/${full_topic.id}`, jwt, {
        method: "PUT",
        body: JSON.stringify(full_topic),
    });
}

/**
 * Requests all stored topics from the API.
 *
 * @returns {Promise<Result<full_topic[]>>} The server's response
 */
export async function getTopics(jwt: string): Promise<Result<full_topic[]>> {
    const result = await apiRequest<any[]>(`${API_URL}topics/`, jwt, {});
    if (!result.ok) return result;
    return {ok: true, data: formatTopics(result.data)};
}

/**
 * Requests topics with status 1 (YES) from the API.
 *
 * @returns {Promise<Result<full_topic[]>>} The server's response
 */
export async function getChosenTopics(jwt: string): Promise<Result<full_topic[]>> {
    const result = await apiRequest<any[]>(`${API_URL}topics/chosen`, jwt, {});
    if (!result.ok) return result;
    return {ok: true, data: formatTopics(result.data)};
}

/**
 * Sends a new topic to the API.
 *
 * @param topic
 * @param jwt
 */
export async function postTopic(topic: topic, jwt: string): Promise<Result<full_topic>> {
    const result = await apiRequest<any>(`${API_URL}topics/`, jwt, {
        method: "POST",
        body: JSON.stringify(topic)
    });
    if (!result.ok) return result;
    return {ok: true, data: formatTopics([result.data])[0]};
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id
 * @param jwt
 */
export async function deleteTopic(_id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}topics/${_id}`, jwt, {
        method: "DELETE"
    });
}

export async function getChosenType(jwt: string): Promise<Result<chosen_type>> {
    return apiRequest<chosen_type>(`${API_URL}topics/type`, jwt, {});
}


export async function putChosenType(type: chosen_type, jwt: string): Promise<Result<chosen_type>> {
    return apiRequest<chosen_type>(`${API_URL}topics/type`, jwt, {
        method: "PUT",
        body: JSON.stringify(type)
    });
}

/**
 *
 * @param topics
 */
function formatTopics(topics: any[]): full_topic[] {
    let formatted: full_topic[] = []

    for (let topic of topics) {
        formatted.push({
            id: topic.FullTopic.id,
            Topic: topic.Topic,
            SubTopic: topic.SubTopic,
            SubSubTopic: topic.SubSubTopic,
            status: topic.FullTopic.status,
            comment: topic.FullTopic.comment,
            supply_chain: topic.FullTopic.supply_chain,
            type: topic.FullTopic.type
        })
    }

    formatted.sort((a, b) => {
        let numA = parseInt(a.Topic.code.slice(1))
        let numB = parseInt(b.Topic.code.slice(1))

        numA = isNaN(numA) ? 0 : numA;
        numB = isNaN(numB) ? 0 : numB;

        if (numA === numB) {
            return 0;
        }
        return numA < numB ? -1 : 1;
    })

    return formatted;
}