'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {threshold} from "@/types/matrix";
import {getEmptyThreshold} from "@/util/threshold";

const API_URL: string | undefined = process.env.API_URL;

export async function getMatrixValues(jwt: string): Promise<any[]> {
    try {
        const result = await UseFetch(API_URL + "matrix/", jwt, {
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

export async function getThreshold(jwt: string): Promise<threshold> {
    try {
        const result = await UseFetch(API_URL + "matrix/threshold", jwt, {
            method: "GET",
        });

        if (!result.ok) {
            console.error('Failed to fetch Threshold Values', result.statusText);
        }
        return await result.json();
    } catch (error) {
        console.error('Error fetching data:', error);
        return getEmptyThreshold();
    }
}

export async function updateThreshold(threshold: threshold, jwt: string): Promise<threshold> {
    try {
        const result = await UseFetch(API_URL + "matrix/threshold", jwt, {
            method: "PUT",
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

export async function resetThreshold(jwt: string) {
    return await updateThreshold(getEmptyThreshold(), jwt);
}
