'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored ratings from the API.
 *
 * @returns {Promise<rating[]>} The server's response
 */
export async function getRatings(): Promise<rating[]> {
    let result = await fetch(API_URL + `ratings/`, {
        mode: "cors",
    });
    let data = await result.json();

    return data.map((item: any) => {
        return item.Rating;
    });
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the rating
 */
export async function deleteRating(_id: number): Promise<any> {
    let result = await fetch(API_URL + `ratings/${_id}`, {
        mode: "cors",
        method: "DELETE"
    });
    return result.status;
}

/**
 * Sends a new rating to the API.
 *
 * @returns {Promise<any>} the server's response.
 */
export async function postRating(rating: rating): Promise<rating> {
    let result = await fetch(API_URL + `ratings/`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(rating),
    });
    return await result.json();
}

/**
 * Sends a modified rating to the API.
 *
 * @returns {Promise<any>} the server's response.
 */
export async function putRating(rating: rating): Promise<rating> {
    let result = await fetch(API_URL + `ratings/${rating.id}`, {
        method: "PUT",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(rating),
    });
    return await result.json();
}