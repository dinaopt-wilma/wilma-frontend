'use server'

export async function UseFetch(url, jwt, options = {}) {
    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${jwt}`,
        Accept: "application/json",
        "Content-Type": "application/json",
    };

    return await fetch(url, {
        ...options,
        mode: "cors",
        headers
    });
}