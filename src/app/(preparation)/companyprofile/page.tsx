'use client';

import React, {ChangeEvent, useEffect, useState} from 'react';
import {getCompanyProfile, updateCompanyProfile} from "@/api/preparation/companyprofile";
import NavButtons from '@/components/NavButtons/NavButtons';
import {keycloak} from "@/auth/keycloak";
import "@/app/(preparation)/companyprofile/style.css"
import {Header} from "@/components/Header/Header";
import TextareaAutosize from "react-textarea-autosize";
import {formatCurrency} from "@/api/util/util";

type FieldConfig = {
    name: keyof CompanyProfile;
    label: string;
    component: "input" | "textarea";
    type?: "text" | "number";
    className?: string;
    displayFormatter?: (value: any) => string;
    tab: 'basic' | 'operations';
    placeholder?: string;
}

const companyProfileFields: FieldConfig[] = [
    {
        name: 'company_name',
        label: 'Unternehmensname',
        component: 'input',
        type: 'text',
        tab: 'basic',
        placeholder: 'Musterfirma'
    },
    {name: 'legal_form', label: 'Rechtsform', component: 'input', type: 'text', tab: 'basic', placeholder: "GmbH"},
    {
        name: 'employee_count',
        label: 'Mitarbeiteranzahl',
        component: 'input',
        type: 'number',
        tab: 'basic',
        placeholder: "50"
    },
    {
        name: 'revenue',
        label: 'Umsatzsumme (€)',
        component: 'input',
        type: 'number',
        displayFormatter: formatCurrency,
        tab: 'basic',
        placeholder: "100.000"
    },
    {
        name: 'balance_sum',
        label: 'Bilanzsumme (€)',
        component: 'input',
        type: 'number',
        displayFormatter: formatCurrency,
        tab: 'basic',
        placeholder: "150.000"
    },
    {
        name: 'industry',
        label: 'Branche / NACE-Code',
        component: 'input',
        type: 'text',
        tab: 'basic',
        placeholder: "IT"
    },
    {
        name: 'sites',
        label: 'Sitz der Firma bzw. Standorte',
        component: 'input',
        tab: 'basic',
        placeholder: "Musterstadt"
    },
    {
        name: 'contact_information',
        label: 'Kontaktinformationen',
        component: 'textarea',
        tab: 'operations',
        placeholder: "z.B. Ansprechperson, E-Mail"
    },
    {
        name: 'products_services',
        label: 'Produkte / Dienstleistungen',
        component: 'textarea',
        tab: 'operations',
        placeholder: "Beschreibung der eigenen Produkte und Dienstleistungen"
    },
    {
        name: 'supply_chain',
        label: 'Beschreibung der Wertschöpfungskette',
        component: 'textarea',
        tab: 'operations',
        placeholder: "Informationen zur vor- und nachgelagerten Wertschöpfungskette"
    },
    {
        name: 'certifications',
        label: 'Zertifizierungen',
        component: 'textarea',
        tab: 'operations',
        placeholder: "z.B. nach ISO"
    },
    {
        name: 'awards',
        label: 'Auszeichnungen / Anerkennungen',
        component: 'textarea',
        tab: 'operations',
        placeholder: "z.B. zum Thema Nachhaltigkeit"
    },
    {
        name: 'additional_info',
        label: 'Sonstiges',
        component: 'textarea',
        tab: 'operations',
        placeholder: 'Sonstige Informationen'
    },
];

const tabs = [
    {id: 'basic', label: 'Basisinformationen'},
    {id: 'operations', label: 'Weitere Angaben'},
] as const;

export default function CompanyProfilePage() {
    const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState<CompanyProfile | null>(null);
    const [activeTab, setActiveTab] = useState<'basic' | 'operations'>('basic');

    useEffect(() => {
        const loadCompanyProfile = async () => {
            try {
                setLoading(true);
                const profile = await getCompanyProfile(keycloak.token ?? '');
                setCompanyProfile(profile);
                setFormData(profile);
            } catch (err) {
                setError('Fehler beim Laden des Unternehmensprofils');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadCompanyProfile();
    }, []);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        const field = companyProfileFields.find(f => f.name === name);

        let processedValue: string | number = value;
        if (field?.type === 'number') {
            processedValue = Number(value) || 0;
            if (processedValue < 0) processedValue = 0;
        }

        setFormData(prev => prev ? {...prev, [name]: processedValue} : null);
    };

    const handleFieldBlur = async () => {
        if (!formData || JSON.stringify(formData) === JSON.stringify(companyProfile)) return;

        try {
            const updatedProfile = await updateCompanyProfile(formData, keycloak.token ?? '');
            setCompanyProfile(updatedProfile);
            setError(null);
        } catch (err) {
            setError('Fehler beim Speichern des Unternehmensprofils');
            console.error(err);
        }
    };

    const getInputValue = (field: FieldConfig) => {
        if (!formData) return '';
        const value = formData[field.name];
        return (field.type === 'number' && value === 0) ? '' : value || '';
    };

    const renderField = (field: FieldConfig) => {
        const commonProps = {
            id: field.name,
            name: field.name,
            onChange: handleInputChange,
            onBlur: handleFieldBlur
        };

        return (
                <div key={field.name} className="field-group">
                    <label htmlFor={field.name}>{field.label}</label>
                    {field.component === "input" ? (
                            <input
                                    {...commonProps}
                                    type={field.type}
                                    value={getInputValue(field)}
                                    placeholder={field.placeholder}
                                    min={field.type === "number" ? 0 : undefined}
                            />
                    ) : (
                            <TextareaAutosize
                                    {...commonProps}
                                    placeholder={field.placeholder}
                                    value={getInputValue(field)}
                                    minRows={3}
                            />
                    )}
                </div>
        );
    };

    if (loading || !companyProfile || error) {
        return (
                <>
                    <Header area="Unternehmensprofil" step={0}/>
                    <div className="loading-state">
                        {loading && "Lade Unternehmensprofil..."}
                        {error}
                    </div>
                </>
        );
    }

    return (
            <div className="company-profile-page">
                <Header area="Unternehmensprofil" step={0}/>

                <div className="company-profile-container">
                    <div className="tabs-container">
                        <div className="tabs-header">
                            {tabs.map(tab => (
                                    <button
                                            key={tab.id}
                                            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                                            onClick={() => setActiveTab(tab.id)}
                                    >
                                        {tab.label}
                                    </button>
                            ))}
                        </div>

                        <div className="tab-content">
                            {companyProfileFields
                                    .filter(field => field.tab === activeTab)
                                    .map(renderField)}
                        </div>
                    </div>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl="/" nextUrl="/workgroup" disablePrevious={true}/>
                </div>
            </div>
    );
}