import "@/components/Toast/Toast.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";

export interface ToastItem {
    id: string;
    message: string;
    type: "error";
}

interface ToastContainerProps {
    toasts: ToastItem[];
    onDismiss: (id: string) => void;
}

export function ToastContainer({toasts, onDismiss}: ToastContainerProps) {
    if (toasts.length === 0) return null;

    return (
            <div className="toast-container" role="region" aria-live="assertive">
                {toasts.map(toast => (
                        <div key={toast.id} className={`toast toast-${toast.type}`} role="alert">
                            <span className="toast-message">{toast.message}</span>
                            <button
                                    type="button"
                                    className="toast-close"
                                    onClick={() => onDismiss(toast.id)}
                                    aria-label="Schließen"
                            >
                                <FontAwesomeIcon icon={faClose}/>
                            </button>
                        </div>
                ))}
            </div>
    );
}