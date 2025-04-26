'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored ratings from the API.
 *
 * @returns {Promise<rating[]>} The server's response
 */
export async function getRatings(jwt: string): Promise<rating[]> {
    let result = await UseFetch(API_URL + `ratings/`, jwt, {});

    return await result.json();
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the rating
 * @param jwt
 */
export async function deleteRating(_id: number, jwt: string): Promise<any> {
    let result = await UseFetch(API_URL + `ratings/${_id}`, jwt, {
        method: "DELETE"
    });
    return result.status;
}

/**
 * Sends a new rating to the API.
 *
 * @returns {Promise<rating>} the server's response.
 */
export async function postRating(rating: rating, jwt: string): Promise<rating> {
    let result = await UseFetch(API_URL + `ratings/`, jwt, {
        method: "POST",
        body: JSON.stringify(rating),
    });
    return await result.json();
}

/**
 * Sends a modified rating to the API.
 *
 * @returns {Promise<rating>} the server's response.
 */
export async function putRating(rating: rating, jwt: string): Promise<rating> {
    let result = await UseFetch(API_URL + `ratings/${rating.id}`, jwt, {
        method: "PUT",
        body: JSON.stringify(rating),
    });
    return await result.json();
}