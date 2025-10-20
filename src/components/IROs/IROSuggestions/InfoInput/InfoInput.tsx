import {PromptOptions} from "@/components/IROs/IROSuggestions/IROSuggestions";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";
import {useEffect} from "react";
import "./InfoInput.css";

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

    return (
            <div className={"info-input-overlay"}>
                <div className={"info-input-wrapper"}>
                    <div className={"info-input-header"}>
                        <h2>Informationen zum Unternehmen</h2>
                        <div className={"flex-spacer"}/>
                        <button onClick={onClose} className={"close-button"}>
                            <FontAwesomeIcon icon={faClose}/>
                        </button>
                    </div>

                    <div className={"input-group"}>
                        <label htmlFor="employees">Anzahl Mitarbeitende:</label>
                        <div className={"flex-spacer"}/>
                        <input
                                type="number"
                                id="employees"
                                value={additionalInformation?.employees || ''}
                                onChange={(e) => handleChange('employees', parseInt(e.target.value) || 0)}
                                placeholder="z.B. 50"
                                autoFocus={true}
                        />
                    </div>

                    <div className={"input-group"}>
                        <label htmlFor="industry">Branche:</label>
                        <div className={"flex-spacer"}/>
                        <input
                                type="text"
                                id="industry"
                                value={additionalInformation?.industry || ''}
                                onChange={(e) => handleChange('industry', e.target.value)}
                                placeholder="z.B. IT, Gesundheitswesen"
                        />
                    </div>

                    <div className={"input-group"}>
                        <label htmlFor="locations">Standorte:</label>
                        <div className={"flex-spacer"}/>
                        <input
                                type="text"
                                id="locations"
                                value={additionalInformation?.locations || ''}
                                onChange={(e) => handleChange('locations', e.target.value)}
                                placeholder="z.B. Inland bzw. Ausland"
                        />
                    </div>

                    <div className={"input-group"}>
                        <label htmlFor="size">Unternehmensgröße:</label>
                        <div className={"flex-spacer"}/>
                        <input
                                type="text"
                                id="size"
                                value={additionalInformation?.size || ''}
                                onChange={(e) => handleChange('size', e.target.value)}
                                placeholder="z.B. KMU, Großunternehmen"
                        />
                    </div>

                    <div className={"larger-input-group"}>
                        <label htmlFor="products">Produkte/Dienstleistungen:</label>
                        <textarea
                                id="products"
                                value={additionalInformation?.products || ''}
                                onChange={(e) => handleChange('products', e.target.value)}
                                placeholder="Beschreiben Sie Ihre Produkte oder Dienstleistungen"
                                rows={3}
                        />
                    </div>

                    <div className={"larger-input-group"}>
                        <label htmlFor="chain">Wertschöpfungskette:</label>
                        <textarea
                                id="chain"
                                value={additionalInformation?.supplyChain || ''}
                                onChange={(e) => handleChange('supplyChain', e.target.value)}
                                placeholder="Relevante Informationen zur vor- und nachgelagerten Wertschöpfungskette"
                                rows={4}
                        />
                    </div>

                    <div className={"larger-input-group"}>
                        <label htmlFor="additional">Sonstiges:</label>
                        <textarea
                                id="additional"
                                value={additionalInformation?.additional || ''}
                                onChange={(e) => handleChange('additional', e.target.value)}
                                placeholder="Weitere relevante Informationen"
                                rows={4}
                        />
                    </div>

                    <div className={"input-warning"}>
                        ACHTUNG: Die hier angegebenen Daten werden ggf. an einen KI-Provider gesendet. Sie sollten hier
                        keine vertraulichen Daten eingeben.
                    </div>
                </div>
            </div>
    )
}

export default InfoInput;