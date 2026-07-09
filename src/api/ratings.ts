'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored ratings from the API.
 *
 * @returns {Promise<Result<rating[]>>} The server's response
 */
export async function getRatings(jwt: string): Promise<Result<rating[]>> {
    return apiRequest<rating[]>(`${API_URL}ratings/`, jwt, {});
}

/**
 * Sends a new rating to the API.
 *
 * @returns {Promise<Result<rating>>} the server's response.
 */
export async function postRating(rating: rating, jwt: string): Promise<Result<rating>> {
    return apiRequest<rating>(`${API_URL}ratings/`, jwt, {
        method: "POST",
        body: JSON.stringify(rating),
    });
}

/**
 * Sends a modified rating to the API.
 *
 * @returns {Promise<Result<rating>>} the server's response.
 */
export async function putRating(rating: rating, jwt: string): Promise<Result<rating>> {
    return apiRequest<rating>(`${API_URL}ratings/${rating.id}`, jwt, {
        method: "PUT",
        body: JSON.stringify(rating),
    });
}
