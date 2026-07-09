export type ApiError = { status: number; message?: string };

export type Result<T> =
    | { ok: true; data: T }
    | { ok: false; error: ApiError };