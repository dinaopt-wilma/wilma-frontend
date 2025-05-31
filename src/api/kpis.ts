'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

/**
 * Requests all stored base KPIs from the API.
 *
 * @returns {Promise<baseKPI[]>} The server's response
 */
export async function getBaseKPIs(jwt: string): Promise<baseKPI[]> {
    let result = await UseFetch(API_URL + `kpis/base`, jwt, {});

    return await result.json();
}

/**
 * Requests all stored MDR-ARs from the API.
 *
 * @returns {Promise<mdr_ar[]>} The server's response
 */
export async function getMDRARs(jwt: string): Promise<mdr_ar[]> {
    let result = await UseFetch(API_URL + `kpis/mdr-ars`, jwt, {});

    return await result.json();
}

/**
 * Requests all stored KPIs that match the chosen topics from the API.
 *
 * @returns {Promise<chosenKPI[]>} The server's response
 */
export async function getChosenKPIs(jwt: string): Promise<chosenKPI[]> {
    let result = await UseFetch(API_URL + `kpis/chosen`, jwt, {});

    let results = await result.json();
    return formatChosenKPIs(results);
}

/**
 * Requests all stored ARs for a given KPI from the API.
 *
 * @returns {Promise<ar[]>} The server's response
 */
export async function getARsForKPI(kpi_id: number, jwt: string): Promise<ar[]> {
    let result = await UseFetch(API_URL + `kpis/${kpi_id}/ars`, jwt, {});

    let results = await result.json();
    let ars: ar[] = []

    for (let row of results) {
        if (row.AR !== null)
            ars.push(row.AR);
    }

    return ars;
}

/**
 * Requests all stored MDRs for a given KPI from the API.
 *
 * @returns {Promise<ar[]>} The server's response
 */
export async function getMDRsForKPI(kpi_id: number, jwt: string): Promise<mdr[]> {
    let result = await UseFetch(API_URL + `kpis/${kpi_id}/mdrs`, jwt, {});

    let results = await result.json();
    let mdrs: mdr[] = []

    for (let row of results) {
        if (row.MDR !== null)
            mdrs.push(row.MDR);
    }

    return mdrs;
}

/**
 * Sends a new KPI rating to the API.
 *
 * @returns {Promise<KPI_rating>} the server's response.
 */
export async function postKPIRating(rating: KPI_rating, jwt: string): Promise<KPI_rating> {
    let result = await UseFetch(API_URL + `kpi-ratings/`, jwt, {
        method: "POST",
        body: JSON.stringify(rating),
    });
    return await result.json();
}

/**
 * Sends a modified KPI rating to the API.
 *
 * @returns {Promise<KPI_rating>} the server's response.
 */
export async function putKPIRating(rating: KPI_rating, jwt: string): Promise<KPI_rating> {
    let result = await UseFetch(API_URL + `kpi-ratings/${rating.id}`, jwt, {
        method: "PUT",
        body: JSON.stringify(rating),
    });
    return await result.json();
}

/**
 * Requests all stored KPIs that match the given topic from the API.
 *
 * @param topic The chosen topic
 * @param jwt
 */
export async function getKPIsForTopic(topic: full_topic, jwt: string): Promise<chosenKPI[]> {
    let result = await UseFetch(API_URL + `kpis/topic-kpi/${topic.id}`, jwt, {});

    return formatChosenKPIs(await result.json());
}

/**
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the KPI rating
 * @param jwt
 */
export async function deleteKPIRating(_id: number, jwt: string): Promise<any> {
    let result = await UseFetch(API_URL + `kpi-ratings/${_id}`, jwt, {
        method: "DELETE"
    });
    return result.status;
}


/**
 * Requests the deletion of all KPI ratings
 */
export async function deleteKPIRatings(jwt: string): Promise<any> {
    let result = await UseFetch(API_URL + `kpi-ratings/`, jwt, {
        method: "DELETE"
    });

    return result.status;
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
                comment: kpi.FullTopic.comment,
                supply_chain: kpi.FullTopic.supply_chain
            },
            KPIRating: kpi.KPIRating
        })
    }

    return formatted;
}