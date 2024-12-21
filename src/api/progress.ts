'use server'
const API_URL: string | undefined = process.env.API_URL

export async function getProgress(link: string): Promise<progress> {
    let result = await fetch(API_URL + `progress/` + link, {
        mode: "cors",
    });

    return await result.json();
}