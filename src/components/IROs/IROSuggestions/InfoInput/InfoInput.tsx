import {PromptOptions} from "@/components/IROs/IROSuggestions/IROSuggestions";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";
import {useEffect} from "react";
import "./InfoInput.css";
import {FieldConfig, FIELDS} from "@/components/IROs/IROSuggestions/InfoInput/fields";

interface InfoInputProps {
    onClose: () => void;
    additionalInformation?: PromptOptions;
    setAdditionalInformation?: (additionalInformation: PromptOptions) => void;
}

const InfoInput = ({onClose, additionalInformation, setAdditionalInformation}: InfoInputProps) => {
    const handleChange = (field: keyof PromptOptions, value: string | number) => {
        if (setAdditionalInformation) {
            setAdditionalInformation({
                ...additionalInformation,
                [field]: value
            });
        }
    };

    const handleKeyPress = (e: KeyboardEvent) => {
        if (e.key === "Escape" || e.key === "Enter") {
            e.stopPropagation();
            onClose();
        }
    }

    useEffect(() => {
        window.addEventListener("keydown", handleKeyPress);
        return () => {
            window.removeEventListener("keydown", handleKeyPress);
        };
    }, []);

    const renderField = (field: FieldConfig, index: number) => {
        const value = additionalInformation?.[field.key] || '';
        const isTextArea = field.type === 'textarea';
        const className = isTextArea ? 'larger-input-group' : 'input-group';

        return (
                <div key={field.key} className={className}>
                    <label htmlFor={field.key}>{field.label}</label>
                    {!isTextArea && <div className="flex-spacer"/>}
                    {isTextArea ? (
                            <textarea
                                    id={field.key}
                                    value={value}
                                    onChange={(e) => handleChange(field.key, e.target.value)}
                                    placeholder={field.placeholder}
                                    rows={field.rows}
                            />
                    ) : (
                            <input
                                    type={field.type}
                                    id={field.key}
                                    value={value}
                                    onChange={(e) => handleChange(
                                            field.key,
                                            field.type === 'number' ? parseInt(e.target.value) || 0 : e.target.value
                                    )}
                                    placeholder={field.placeholder}
                                    autoFocus={index === 0}
                            />
                    )}
                </div>
        );
    };

    return (
            <div className="info-input-overlay">
                <div className="info-input-wrapper">
                    <div className="info-input-header">
                        <h2>Informationen zum Unternehmen</h2>
                        <div className="flex-spacer"/>
                        <button onClick={onClose} className="close-button">
                            <FontAwesomeIcon icon={faClose}/>
                        </button>
                    </div>

                    {FIELDS.map(renderField)}

                    <div className="input-warning">
                        ACHTUNG: Die hier angegebenen Daten werden ggf. an einen KI-Provider gesendet. Sie sollten hier
                        keine vertraulichen Daten eingeben.
                    </div>
                </div>
            </div>
    );
}

export default InfoInput;