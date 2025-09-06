'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL;

export async function getMatrixValues(jwt: string): Promise<matrix[]> {
    try {
        const result = await UseFetch(API_URL + "matrix", jwt, {
            method: "GET",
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
export async function getThreshold(id: number, jwt: string) : Promise<treshold>{
    try {
        const result = await UseFetch(API_URL + "matrix/threshold/" + id, jwt, {
            method: "GET",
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

export async function setThreshold(id: number, threshold: treshold, jwt: string): Promise<treshold> {
    try {
        const result = await UseFetch(API_URL + "matrix/threshold/" + id, jwt, {
            method: "PUT", // Je nach Backend kann auch POST passend sein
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

export async function resetThreshold(jwt: string): Promise<void> {
    try {
        const result = await UseFetch(API_URL + "matrix/threshold/0", jwt, {
            method: "DELETE",
        })

        if (!result.ok) {
            console.error("Failed to delete threshold", result.statusText);
        }

        return await result.json();
    } catch (error) {
        console.error("Error deleting threshold:", error);
        return;
    }
}
