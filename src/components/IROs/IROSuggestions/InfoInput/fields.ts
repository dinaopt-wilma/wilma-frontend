import {PromptOptions} from "@/components/IROs/IROSuggestions/IROSuggestions";

export interface FieldConfig {
    key: keyof PromptOptions;
    label: string;
    placeholder: string;
    type: 'text' | 'number' | 'textarea';
    rows?: number;
}

export const FIELDS: FieldConfig[] = [
    {key: 'employees', label: 'Anzahl Mitarbeitende:', placeholder: 'z.B. 50', type: 'number'},
    {key: 'industry', label: 'Branche:', placeholder: 'z.B. IT, Gesundheitswesen', type: 'text'},
    {key: 'locations', label: 'Standorte:', placeholder: 'z.B. Inland bzw. Ausland', type: 'text'},
    {key: 'size', label: 'Unternehmensgröße:', placeholder: 'z.B. KMU, Großunternehmen', type: 'text'},
    {
        key: 'products',
        label: 'Produkte/Dienstleistungen:',
        placeholder: 'Beschreiben Sie Ihre Produkte und/oder Dienstleistungen',
        type: 'textarea',
        rows: 3
    },
    {
        key: 'supplyChain',
        label: 'Wertschöpfungskette:',
        placeholder: 'Relevante Informationen zur vor- und nachgelagerten Wertschöpfungskette',
        type: 'textarea',
        rows: 4
    },
    {key: 'additional', label: 'Sonstiges:', placeholder: 'Weitere Angaben', type: 'textarea', rows: 4}
];