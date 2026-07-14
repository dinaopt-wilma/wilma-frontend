'use server'
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";

const API_URL: string | undefined = process.env.API_URL

export async function sendmail(mail: mail, jwt: string): Promise<Result<void>> {
    return apiRequest<void>(API_URL + 'mail/send', jwt, {
        method: 'POST',
        body: JSON.stringify(mail),
    });
}