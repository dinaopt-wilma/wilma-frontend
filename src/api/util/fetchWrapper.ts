'use server';
import type {Result} from "@/types/apiResult";

export async function UseFetch(
    url: string,
    jwt: string,
    options: RequestInit = {}
): Promise<Response> {
    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${jwt}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };

    return await fetch(url, {
        ...options,
        mode: 'cors',
        headers,
    });
}

export async function apiRequest<T>(
    url: string,
    jwt: string,
    options: RequestInit = {}
): Promise<Result<T>> {
    try {
        const response = await fetch(url, {
            ...options,
            mode: 'cors',
            headers: {
                ...options.headers,
                'Authorization': `Bearer ${jwt}`,
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const body = await response.text().catch(() => '');
            return {ok: false, error: {status: response.status, message: body || undefined}};
        }

        const text = await response.text();
        return {ok: true, data: (text ? JSON.parse(text) : undefined) as T};
    } catch {
        return {ok: false, error: {status: 0, message: 'Netzwerkfehler'}};
    }
}
