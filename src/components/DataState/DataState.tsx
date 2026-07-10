import React from "react";
import "@/components/DataState/DataState.css";
import type {AsyncStatus} from "@/hooks/useAsyncData";

interface DataStateProps {
    status: AsyncStatus;
    onRetry: () => void;
    children?: React.ReactNode;
}

export function DataState({status, onRetry, children}: DataStateProps) {
    if (status === 'loading') {
        return <div className="data-state" role="status">Lädt…</div>;
    }

    if (status === 'error') {
        return (
                <div className="data-state data-state-error" role="alert">
                    <p className="data-state-message">Daten konnten nicht geladen werden.</p>
                    <button type="button" className="data-state-retry" onClick={onRetry}>
                        Erneut versuchen
                    </button>
                </div>
        );
    }

    return <>{children}</>;
}
