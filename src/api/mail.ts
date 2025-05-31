'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function sendmail(mail: mail, jwt: string) {
    const response = await UseFetch(API_URL + 'mail/send', jwt, {
        method: 'POST',
        body: JSON.stringify(mail),
    });

    if (!response.ok) {
        console.error('Failed to send email');
    } else {
        console.log('Email sent successfully');
    }
}