'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored base KPIs from the API.
 *
 * @returns {Promise<baseKPI[]>} The server's response
 */
export async function getBaseKPIs(): Promise<baseKPI[]> {
    let result = await fetch(API_URL + `kpis/base`, {
        mode: "cors",
    });

    return await result.json();
}

/**
 * Requests all stored KPIs that match the chosen topics from the API.
 *
 * @returns {Promise<chosenKPI[]>} The server's response
 */
export async function getChosenKPIs(): Promise<chosenKPI[]> {
    let result = await fetch(API_URL + `kpis/chosen`, {
        mode: "cors",
    });

    let results = await result.json();
    return formatChosenKPIs(results);
}

/**
 * Sends a new KPI rating to the API.
 *
 * @returns {Promise<KPI_rating>} the server's response.
 */
export async function postKPIRating(rating: KPI_rating): Promise<KPI_rating> {
    let result = await fetch(API_URL + `kpi-ratings/`, {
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
 * Sends a modified KPI rating to the API.
 *
 * @returns {Promise<KPI_rating>} the server's response.
 */
export async function putKPIRating(rating: KPI_rating): Promise<KPI_rating> {
    let result = await fetch(API_URL + `kpi-ratings/${rating.id}`, {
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

/**
 * Requests all stored KPIs that match the given topic from the API.
 *
 * @param topic The chosen topic
 */
export async function getKPIsForTopic(topic: full_topic): Promise<chosenKPI[]> {
    let result = await fetch(API_URL + `kpis/topic-kpi/${topic.id}`, {
        mode: "cors",
    });

    return formatChosenKPIs(await result.json());
}


/**
 *
 * @param kpis
 */
function formatChosenKPIs(kpis: any) {
    if (kpis.length === 0) {
        return [];
    }

    let formatted: chosenKPI[] = []
    for (let kpi of kpis) {
        formatted.push({
            KPI: kpi.KPI,
            FullTopic: {
                id: kpi.FullTopic.id,
                Topic: kpi.Topic,
                SubTopic: kpi.SubTopic,
                SubSubTopic: kpi.SubSubTopic,
                status: kpi.FullTopic.status,
                comment: kpi.FullTopic.comment
            },
            KPIRating: kpi.KPIRating
        })
    }

    return formatted;
}