'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 * Sends an updated sub topic to the API. If successful, the update should be saved permanently.
 *
 * @param full_topic The updated topic
 * @returns {Promise<any>} The server's response
 */
export async function putFullTopic(full_topic: full_topic): Promise<any> {
    let result = await fetch(API_URL + `topics/${full_topic.id}`, {
        method: "PUT",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify(full_topic),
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

    return formatTopics(await result.json());
}

/**
 * Requests topics with status 1 (YES) from the API.
 *
 * @returns {Promise<full_topic[]>} The server's response
 */
export async function getChosenTopics(): Promise<full_topic[]> {
    let result = await fetch(API_URL + `topics/chosen`, {
        mode: "cors",
    });

    return formatTopics(await result.json());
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
            comment: topic.FullTopic.comment
        })
    }

    return formatted;
}