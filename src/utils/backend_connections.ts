'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 * Sends an updated topic to the API. If successful, the update should be saved permanently.
 *
 * @param topic The updated topic
 * @returns {Promise<any>} The server's response
 */
export async function putTopic(topic: topic) {
    let result = await fetch(API_URL + `topics/${topic.id}/`, {
        method: "PUT",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(topic),
    });
    return await result.json();
}

/**
 * Requests all stored topics from the API.
 *
 * @returns {Promise<any>} The server's response
 */
export async function getTopics() {
    let result = await fetch(API_URL + `topics/`, {
        mode: "cors",
    });
    return await result.json();
}