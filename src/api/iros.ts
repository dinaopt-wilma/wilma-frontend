'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored iros from the API.
 *
 * @returns {Promise<iro[]>} The server's response
 */
export async function getIROs(): Promise<iro[]> {
    let result = await fetch(API_URL + `iros/`, {
        mode: "cors",
    });

    return await result.json();
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the iro
 */
export async function deleteIRO(_id: number): Promise<any> {
    let result = await fetch(API_URL + `iros/${_id}`, {
        mode: "cors",
        method: "DELETE"
    });

    return result.status;
}

/**
 * Sends a deletion request for all IROs to the API.
 */
export async function deleteAllIROs(): Promise<any> {
    let result = await fetch(API_URL + `iros/`, {
        mode: "cors",
        method: "DELETE"
    });

    return result.status;
}

/**
 * Sends a new iro to the API.
 *
 * @returns {Promise<iro>} the server's response.
 */
export async function postIRO(iro: iro): Promise<iro> {
    let result = await fetch(API_URL + `iros/`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(iro),
    });
    return await result.json();
}

/**
 * Sends a modified iro to the API.
 *
 * @returns {Promise<iro>} the server's response.
 */
export async function putIRO(iro: iro): Promise<iro> {
    let result = await fetch(API_URL + `iros/${iro.id}`, {
        method: "PUT",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(iro),
    });
    return await result.json();
}