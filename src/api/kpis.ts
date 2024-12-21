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
 * Requests all stored MDR-ARs from the API.
 *
 * @returns {Promise<mdr_ar[]>} The server's response
 */
export async function getMDRARs(): Promise<mdr_ar[]> {
    let result = await fetch(API_URL + `kpis/mdr-ars`, {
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
 * Requests all stored ARs for a given KPI from the API.
 *
 * @returns {Promise<ar[]>} The server's response
 */
export async function getARsForKPI(kpi_id: number): Promise<ar[]> {
    let result = await fetch(API_URL + `kpis/${kpi_id}/ars`, {
        mode: "cors",
    });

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
export async function getMDRsForKPI(kpi_id: number): Promise<mdr[]> {
    let result = await fetch(API_URL + `kpis/${kpi_id}/mdrs`, {
        mode: "cors",
    });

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
 * Sends a deletion request to the API.
 *
 * @param _id The ID of the KPI rating
 */
export async function deleteKPIRating(_id: number): Promise<any> {
    let result = await fetch(API_URL + `kpi-ratings/${_id}`, {
        mode: "cors",
        method: "DELETE"
    });
    return result.status;
}


/**
 * Requests the deletion of all KPI ratings
 */
export async function deleteKPIRatings(): Promise<any> {
    let result = await fetch(API_URL + `kpi-ratings/`, {
        mode: "cors",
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
                comment: kpi.FullTopic.comment
            },
            KPIRating: kpi.KPIRating
        })
    }

    return formatted;
}