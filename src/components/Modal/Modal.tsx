import {ReactNode} from "react";
import "@/components/Modal/Modal.css"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";

interface ModalProps {
    children: ReactNode;
    onClose: () => void;
    isOpen: boolean;
    title: string;
}

export default function Modal({children, onClose, isOpen, title}: ModalProps) {
    if (!isOpen) return null;

    return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>{title}</h2>
                        <div className="flex-spacer"/>
                        <button onClick={onClose} className="close-button">
                            <FontAwesomeIcon icon={faClose}/>
                        </button>
                    </div>
                    {children}
                </div>
            </div>
    );
}