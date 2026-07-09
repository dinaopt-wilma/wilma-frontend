'use client';
import React, {createContext, useCallback, useContext, useState} from "react";
import {ToastContainer, ToastItem} from "@/components/Toast/Toast";

interface ToastContextProps {
    showError: (message: string) => void;
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined);

const AUTO_DISMISS_MS = 5000;

export const ToastProvider = ({children}: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    const dismiss = useCallback((id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    const showError = useCallback((message: string) => {
        const id = crypto.randomUUID();
        setToasts(prev => [...prev, {id, message, type: "error"}]);
        setTimeout(() => dismiss(id), AUTO_DISMISS_MS);
    }, [dismiss]);

    return (
            <ToastContext.Provider value={{showError}}>
                {children}
                <ToastContainer toasts={toasts} onDismiss={dismiss}/>
            </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast must be used within a ToastProvider");
    return context;
};