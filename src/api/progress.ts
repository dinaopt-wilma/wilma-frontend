'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function getProgress(link: string, jwt: string): Promise<progress> {
    let result = await UseFetch(API_URL + `progress/` + link, jwt, {});

    return await result.json();
}