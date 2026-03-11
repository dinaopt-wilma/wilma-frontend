import {formatCurrency} from "@/util/currency";

export type FieldHelpConfig =
    | {
    type: 'text';
    text: string;
}
    | {
    type: 'image';
    imageSrc: string;
    alt: string;
    maxWidth?: number;
};

export type FieldConfig = {
    name: keyof CompanyProfile;
    label: string;
    type?: "text" | "number";
    className?: string;
    displayFormatter?: (value: any) => string;
    tab: 'basic' | 'operations';
    placeholder?: string;
    help?: FieldHelpConfig;
}

export const companyProfileFields: FieldConfig[] = [
    {
        name: 'company_name',
        label: 'Unternehmensname',
        type: 'text',
        tab: 'basic',
        placeholder: 'Musterfirma'
    },
    {
        name: "company_structure",
        label: "Unternehmensstruktur",
        tab: "operations",
        placeholder: "Einzel- oder Konzernebene / Muttergesellschaft, Tochtergesellschaft etc."
    },
    {
        name: 'legal_form',
        label: 'Rechtsform',
        type: 'text',
        tab: 'basic',
        placeholder: "GmbH"
    },
    {
        name: 'employee_count',
        label: 'Mitarbeiteranzahl',
        type: 'number',
        tab: 'basic',
        placeholder: "50"
    },
    {
        name: 'revenue',
        label: 'Umsatzsumme (€)',
        type: 'number',
        displayFormatter: formatCurrency,
        tab: 'basic',
        placeholder: "100.000"
    },
    {
        name: 'balance_sum',
        label: 'Bilanzsumme (€)',
        type: 'number',
        displayFormatter: formatCurrency,
        tab: 'basic',
        placeholder: "150.000"
    },
    {
        name: 'industry',
        label: 'Branche / NACE-Code',
        type: 'text',
        tab: 'basic',
        placeholder: "IT"
    },
    {
        name: 'sites',
        label: 'Sitz der Firma bzw. Standorte',
        tab: 'basic',
        placeholder: "Musterstadt"
    },
    {
        name: 'contact_information',
        label: 'Kontaktinformationen',
        tab: 'operations',
        placeholder: "z.B. Ansprechperson, E-Mail"
    },
    {
        name: 'products_services',
        label: 'Produkte / Dienstleistungen',
        tab: 'operations',
        placeholder: "Beschreibung der eigenen Produkte und Dienstleistungen"
    },
    {
        name: 'supply_chain',
        label: 'Beschreibung der Wertschöpfungskette',
        tab: 'operations',
        placeholder: "Informationen zur vor- und nachgelagerten Wertschöpfungskette",
        help: {
            type: 'image',
            imageSrc: '/images/supplychain.png',
            alt: 'Beispiel zur Wertschöpfungskette',
            maxWidth: 820
        }
    },
    {
        name: 'certifications',
        label: 'Zertifizierungen',
        tab: 'operations',
        placeholder: "z.B. nach ISO"
    },
    {
        name: 'awards',
        label: 'Auszeichnungen / Anerkennungen',
        tab: 'operations',
        placeholder: "z.B. zum Thema Nachhaltigkeit"
    },
    {
        name: 'additional_info',
        label: 'Bemerkungen',
        tab: 'operations',
        placeholder: 'Sonstige Informationen'
    },
];