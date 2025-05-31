'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored iros from the API.
 *
 * @returns {Promise<iro[]>} The server's response
 */
export async function getIROs(jwt: string): Promise<iro[]> {
    let result = await UseFetch(API_URL + `iros/`, jwt, {});

    return await result.json();
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the iro
 */
export async function deleteIRO(_id: number, jwt: string): Promise<any> {
    let result = await UseFetch(API_URL + `iros/${_id}`, jwt, {
        method: "DELETE"
    });

    return result.status;
}

/**
 * Sends a deletion request for all IROs to the API.
 */
export async function deleteAllIROs(jwt: string): Promise<any> {
    let result = await UseFetch(API_URL + `iros/`, jwt, {
        method: "DELETE"
    });

    return result.status;
}

/**
 * Sends a new iro to the API.
 *
 * @returns {Promise<iro>} the server's response.
 */
export async function postIRO(iro: iro, jwt: string): Promise<iro> {
    let result = await UseFetch(API_URL + `iros/`, jwt, {
        method: "POST",
        body: JSON.stringify(iro),
    });

    return await result.json();
}

/**
 * Sends a modified iro to the API.
 *
 * @returns {Promise<iro>} the server's response.
 */
export async function putIRO(iro: iro, jwt: string): Promise<iro> {
    let result = await UseFetch(API_URL + `iros/${iro.id}`, jwt, {
        method: "PUT",
        body: JSON.stringify(iro),
    });

    return await result.json();
}