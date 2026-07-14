'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored iros from the API.
 *
 * @returns {Promise<Result<iro[]>>} The server's response
 */
export async function getIROs(jwt: string): Promise<Result<iro[]>> {
    return apiRequest<iro[]>(`${API_URL}iros/`, jwt, {});
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the iro
 */
export async function deleteIRO(_id: number, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}iros/${_id}`, jwt, {
        method: "DELETE"
    });
}

/**
 * Sends a deletion request for all IROs to the API.
 */
export async function deleteAllIROs(jwt: string): Promise<Result<void>> {
    return apiRequest<void>(`${API_URL}iros/`, jwt, {
        method: "DELETE"
    });
}

/**
 * Sends a new iro to the API.
 *
 * @returns {Promise<Result<iro>>} the server's response.
 */
export async function postIRO(iro: iro, jwt: string): Promise<Result<iro>> {
    return apiRequest<iro>(`${API_URL}iros/`, jwt, {
        method: "POST",
        body: JSON.stringify(iro),
    });
}

/**
 * Sends a modified iro to the API.
 *
 * @returns {Promise<Result<iro>>} the server's response.
 */
export async function putIRO(iro: iro, jwt: string): Promise<Result<iro>> {
    return apiRequest<iro>(`${API_URL}iros/${iro.id}`, jwt, {
        method: "PUT",
        body: JSON.stringify(iro),
    });
}
