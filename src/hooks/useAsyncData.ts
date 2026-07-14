'use client';
import {useCallback, useEffect, useRef, useState} from "react";
import type {Result} from "@/types/apiResult";

export type AsyncStatus = 'loading' | 'error' | 'ready';

export function useAsyncData<T>(loader: () => Promise<Result<T>>): {
    status: AsyncStatus;
    data: T | undefined;
    setData: React.Dispatch<React.SetStateAction<T | undefined>>;
    reload: () => void;
} {
    const [status, setStatus] = useState<AsyncStatus>('loading');
    const [data, setData] = useState<T | undefined>(undefined);

    const loaderRef = useRef(loader);
    loaderRef.current = loader;

    const reload = useCallback(async () => {
        setStatus('loading');
        const res = await loaderRef.current();
        if (res.ok) {
            setData(res.data);
            setStatus('ready');
        } else {
            setStatus('error');
        }
    }, []);

    useEffect(() => {
        reload();
    }, [reload]);

    return {status, data, setData, reload};
}
