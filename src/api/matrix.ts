'use server'
import {UseFetch} from "@/api/util/fetchWrapper";
import {threshold} from "@/types/matrix";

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
        return {
            inside_out_threshold: 1,
            outside_in_threshold: 1,
            inside_out_threshold_reason: '',
            outside_in_threshold_reason: '',
            remark: '',
        };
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

export async function resetThreshold(jwt: string): Promise<void> {
    const defaultthreshold = {
        inside_out_threshold: 3,
        outside_in_threshold: 3,
        inside_out_threshold_reason: '',
        outside_in_threshold_reason: '',
        remark: '',
    }
    try {
        await updateThreshold(defaultthreshold, jwt);
    } catch (error) {
        console.error("Error reset threshold:", error);
        return;
    }
}
