'use server'
const API_URL: string | undefined = process.env.API_URL;

export async function getMatrixValues(category: string): Promise<matrix[]> {
    try {
        const result = await fetch(API_URL + "matrix?category=" + category, {
            method: "GET",
            mode: "cors",
        });

        if (!result.ok) {
            console.error('Failed to fetch Matrix Values', result.statusText);
        }
        return await result.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return [];
    }
}
export async function getThreshold(id: number) : Promise<treshold>{
    try {
        const result = await fetch(API_URL + "matrix/threshold/" + id, {
            method: "GET",
            mode: "cors",
        });

        if (!result.ok) {
            console.error('Failed to fetch Threshold Values', result.statusText);
        }
        return await result.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return {
            inside_out_threshold: 1,
            outside_in_threshold: 1,
            inside_out_threshold_reason: '',
            outside_in_threshold_reason: '',
        };
    }
}

export async function setThreshold(id: number, threshold: treshold): Promise<treshold> {
    try {
        const result = await fetch(API_URL + "matrix/threshold/" + id, {
            method: "PUT", // Je nach Backend kann auch POST passend sein
            mode: "cors",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(threshold),
        });

        if (!result.ok) {
            console.error("Failed to update threshold", result.statusText);
        }
        return await result.json();
    } catch (error) {
        console.error("Error updating threshold:", error);
        return threshold;
    }
}
