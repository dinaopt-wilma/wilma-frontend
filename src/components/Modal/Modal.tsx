import {ReactNode} from "react";
import "@/components/Modal/Modal.css"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";
import {Help} from "@/components/Help/Help";

interface ModalProps {
    children: ReactNode;
    onClose: () => void;
    isOpen: boolean;
    title: string;
    help?: string;
}

export default function Modal({children, onClose, isOpen, title, help}: ModalProps) {
    if (!isOpen) return null;

    return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={e => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>{title}</h2>
                        {help && <Help message={help}/>}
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