'use server'
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

/**
 * Request a pre-filled DNK template
 */
export async function fetchDNKTemplate(jwt: string) {
    const res = await UseFetch(API_URL + `reports/dnk`, jwt, {})
    const arrayBuffer = await res.arrayBuffer()
    const base64 = Buffer.from(arrayBuffer).toString('base64')

    return {
        success: true,
        data: {
            base64,
            contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            filename: 'export.xlsx'
        }
    }
}

/**
 *  Requests report generation by the API
 */
export async function requestReportGeneration(jwt: string) {
    let result = await UseFetch(API_URL + `reports/generate`, jwt, {});

    return result.status;
}

/**
 * Fetches a generated report in the specified format
 * Currently supported: tex, md, docx
 *
 * @param format The desired report format
 * @param jwt
 */
export async function fetchReportData(format: string, jwt: string) {
    try {
        const response = await UseFetch(API_URL + `reports?file_format=${format}`, jwt, {});

        if (!response.ok) {
            throw new Error("Failed to fetch report");
        }

        const contentType = response.headers.get('Content-Type') || `application/${format}`;

        const contentDisposition = response.headers.get('Content-Disposition');
        const filename = contentDisposition
            ? contentDisposition.split('filename=')[1]?.replace(/["']/g, '')
            : `report.${format}`;

        const arrayBuffer = await response.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString('base64');

        return {
            success: true,
            data: {
                base64,
                contentType,
                filename
            }
        };
    } catch (error) {
        console.error('Error fetching report: ', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        };
    }
}