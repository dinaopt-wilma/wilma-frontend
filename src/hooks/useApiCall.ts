'use client';
import {useCallback} from "react";
import {useToast} from "@/providers/ToastProvider";
import {resolveErrorMessage} from "@/util/errorMessages";
import type {Result} from "@/types/apiResult";

export function useApiCall() {
    const {showError} = useToast();

    return useCallback(async function call<T>(
            fn: () => Promise<Result<T>>,
            context?: string
    ): Promise<Result<T>> {
        const result = await fn();
        if (!result.ok) showError(resolveErrorMessage(result.error, context));
        return result;
    }, [showError]);
}