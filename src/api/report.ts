'use server'
const API_URL: string | undefined = process.env.API_URL

/**
 *  Requests report generation by the API
 */
export async function requestReportGeneration() {
    let result = await fetch(API_URL + `reports/generate`, {
        mode: "cors",
    });

    return result.status;
}

/**
 * Fetches a generated report in the specified format
 * Currently supported: tex, md, docx
 *
 * @param format The desired report format
 */
export async function fetchReportData(format: string) {
    try {
        const response = await fetch(API_URL + `reports?file_format=${format}`, {
            mode: "cors",
        });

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