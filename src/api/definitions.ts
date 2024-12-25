'use server'
import {LexResponse, LexServClient} from "@/services/lexserv-client";

const requestCache = new Map<string, Promise<LexResponse>>();

export async function get_definition(word: string, api: string): Promise<LexResponse> {
    const cacheKey = `def:${word}`;

    if (requestCache.has(cacheKey)) {
        return requestCache.get(cacheKey)!;
    }

    const requestPromise = (async () => {
        try {
            const client = await LexServClient.getInstance();
            const response = await client.getDefinition(word, api);
            requestCache.delete(cacheKey);
            return response;
        } catch (error) {
            requestCache.delete(cacheKey);
            throw error;
        }
    })();

    requestCache.set(cacheKey, requestPromise);

    return requestPromise;
}

export async function query_word(word: string, api: string): Promise<LexResponse> {
    const cacheKey = `query:${word}`;

    if (requestCache.has(cacheKey)) {
        return requestCache.get(cacheKey)!;
    }

    const requestPromise = (async () => {
        try {
            const client = await LexServClient.getInstance();
            const response = await client.searchWord(word, api);
            requestCache.delete(cacheKey);
            return response;
        } catch (error) {
            requestCache.delete(cacheKey);
            throw error;
        }
    })();

    requestCache.set(cacheKey, requestPromise);

    return requestPromise;
}