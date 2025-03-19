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
 * @param topic
 */
export async function postTopic(topic: topic): Promise<full_topic> {
    let result = await fetch(API_URL + `topics/`, {
        method: "POST",
        mode: "cors",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(topic)
    });


    return formatTopics([await result.json()])[0];
}

/**
 *
 * @param _id
 */
export async function deleteTopic(_id: number): Promise<number> {
    let result = await fetch(API_URL + `topics/${_id}`, {
        method: "DELETE",
        mode: "cors"
    });

    return result.status;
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
            supply_chain: topic.FullTopic.supply_chain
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