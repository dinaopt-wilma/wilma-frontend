import type {ApiError} from "@/types/apiResult";

export const errorMessages: Record<number, string> = {
    0: "Netzwerkfehler. Bitte Verbindung prüfen.",
    400: "Ungültige Anfrage.",
    401: "Nicht angemeldet. Bitte neu einloggen.",
    403: "Keine Berechtigung.",
    404: "Nicht gefunden.",
    409: "Die Daten wurden zwischenzeitlich geändert.",
    422: "Die Eingaben sind unvollständig oder ungültig.",
    500: "Serverfehler. Bitte später erneut versuchen.",
    503: "Dienst momentan nicht erreichbar.",
};

export const fallbackMessage = "Es ist ein Fehler aufgetreten.";

export function resolveErrorMessage(error: ApiError, context?: string): string {
    const base = errorMessages[error.status] ?? fallbackMessage;
    return context ? `${context}: ${base}` : base;
}