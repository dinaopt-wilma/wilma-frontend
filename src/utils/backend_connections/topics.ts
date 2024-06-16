'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 * Sends an updated sub topic to the API. If successful, the update should be saved permanently.
 *
 * @param sub_topic The updated sub topic
 * @returns {Promise<any>} The server's response
 */
export async function putSubTopic(sub_topic: sub_topic): Promise<any> {
    let result = await fetch(API_URL + `topics/sub_topics/${sub_topic.id}`, {
        method: "PUT",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(sub_topic),
    });
    return await result.json();
}

/**
 * Sends an updated sub-sub-topic to the API. If successful, the update should be saved permanently.
 *
 * @param sub_sub_topic The updated sub-sub-topic
 * @returns {Promise<any>} The server's response
 */
export async function putSubSubTopic(sub_sub_topic: sub_sub_topic): Promise<any> {
    let result = await fetch(API_URL + `topics/sub_sub_topics/${sub_sub_topic.id}`, {
        method: "PUT",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(sub_sub_topic),
    });
    return await result.json();
}

/**
 * Requests all stored topics from the API.
 *
 * @returns {Promise<full_topic[]>} The server's response
 */
export async function getTopics(): Promise<full_topic[]> {
    let result = await fetch(API_URL + `topics/`, {
        mode: "cors",
    });

    let results = await result.json();

    let idx = 0;
    let topics: full_topic[] = []

    for (let item of results) {
        item = {
            ...item,
            "id": idx
        };
        idx += 1;
        topics = [...topics, item]
    }

    return topics;
}