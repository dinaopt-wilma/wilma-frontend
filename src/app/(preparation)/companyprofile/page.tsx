'use client';

import React, {ChangeEvent, useEffect, useState} from 'react';
import {getCompanyProfile, updateCompanyProfile} from "@/api/preparation/companyprofile";
import NavButtons from '@/components/NavButtons/NavButtons';
import {keycloak} from "@/auth/keycloak";
import "@/app/(preparation)/companyprofile/companyprofile.css"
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
}
const companyProfileFields: FieldConfig[] = [
    {name: 'company_name', label: 'Unternehmensname', component: 'input', type: 'text'},
    {name: 'legal_form', label: 'Rechtsform', component: 'input', type: 'text'},
    {name: 'employee_count', label: 'Mitarbeiteranzahl', component: 'input', type: 'number'},
    {
        name: 'revenue',
        label: 'Umsatzsumme (€)',
        component: 'input',
        type: 'number',
        displayFormatter: formatCurrency
    },
    {
        name: 'balance_sum',
        label: 'Bilanzsumme (€)',
        component: 'input',
        type: 'number',
        displayFormatter: formatCurrency
    },
    {name: 'industry', label: 'Branche / NACE-Code', component: 'input', type: 'text'},
    {name: 'sites', label: 'Sitz der Firma bzw. Standorte', component: 'textarea', className: 'grid-box'},
    {name: 'products_services', label: 'Produkte / Dienstleistungen', component: 'textarea', className: 'grid-box'},
    {
        name: 'supply_chain',
        label: 'Beschreibung der Wertschöpfungskette',
        component: 'textarea',
        className: 'grid-box'
    },
    {name: 'certifications', label: 'Zertifizierungen', component: 'textarea'},
    {name: 'awards', label: 'Auszeichnungen / Anerkennungen', component: 'textarea'},
    {name: 'contact_information', label: 'Kontaktinformationen', component: 'textarea', className: 'grid-box'},
];

export default function CompanyProfilePage() {
    const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [formData, setFormData] = useState<CompanyProfile | null>(null);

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

        let processedValue: string | number = value;
        if (name === 'employee_count') {
            processedValue = Number(value) || 0;
            if (processedValue < 0) processedValue = 0;
        } else if (name === 'revenue') {
            processedValue = Number(value) || 0;
            if (processedValue < 0) processedValue = 0;
        } else if (name === 'balance_sum') {
            processedValue = Number(value) || 0;
            if (processedValue < 0) processedValue = 0;
        }

        setFormData(prev => prev ? {...prev, [name]: processedValue} : null);
    };

    const handleDone = () => {
        if (!formData) return;
        setFormData(companyProfile);
        setIsEditing(false);
    };

    const handleFieldBlur = async () => {
        if (!formData) return;

        if (JSON.stringify(formData) === JSON.stringify(companyProfile)) return;

        try {
            const updatedProfile = await updateCompanyProfile(formData, keycloak.token ?? '');
            setCompanyProfile(updatedProfile);
            setError(null);
        } catch (err) {
            setError('Fehler beim Speichern des Unternehmensprofils');
            console.error(err);
        }
    }

    const formatInputValue = (field: FieldConfig) => {
        if (formData) {
            const value = formData[field.name];
            if (field.type === 'number' && value === 0) {
                return '';
            }
            return value || '';
        }
    }

    const getDisplayValue = (field: FieldConfig) => {
        if (companyProfile) {
            const value = companyProfile[field.name];
            if (field.displayFormatter) {
                return field.displayFormatter(value);
            }
            if (field.type === 'number' && value === 0) {
                return '';
            }
            return value;
        }
    };

    if (loading || error || !companyProfile) {
        return (
                <>
                    <Header area="Unternehmensprofil" step={0}/>
                    <div className="loading-state">
                        {loading && "Lade Unternehmensprofil..."}
                        {error}
                        {!loading && !companyProfile && !error && "Kein Unternehmenprofil gefunden."}
                    </div>
                </>
        )
    }

    return (
            <div className={"company-profile-page"}>
                <Header area="Unternehmensprofil" step={0}/>

                <div className="company-profile-container container">

                    <div className="form-control">
                        <h2>Unternehmensprofil</h2>
                        {!isEditing ? (
                                <button
                                        onClick={() => setIsEditing(true)}
                                        className="form-control-button"
                                >
                                    Bearbeiten
                                </button>
                        ) : (
                                <button
                                        onClick={handleDone}
                                        className="form-control-button"
                                        disabled={loading}
                                >
                                    Fertig
                                </button>
                        )}
                    </div>

                    {loading && isEditing && (
                            <div className="loading-state">
                                Speichere Änderungen...
                            </div>
                    )}

                    <div className="form-container">
                        {isEditing ? (
                                <form className="company-profile-form">
                                    {
                                        companyProfileFields.map((field) => {
                                            const props = {
                                                id: field.name,
                                                name: field.name,
                                                value: formatInputValue(field),
                                                onChange: handleInputChange,
                                                onBlur: handleFieldBlur
                                            }

                                            return (
                                                    <div key={field.name} className={field.className}>
                                                        <label>{field.label}</label>
                                                        {field.component === "input" ?
                                                                <input {...props} type={field.type}
                                                                       min={field.type === "number" ? 0 : undefined}/> :
                                                                <TextareaAutosize {...props} minRows={3}/>
                                                        }
                                                    </div>
                                            );
                                        })
                                    }
                                </form>
                        ) : (
                                <div className="company-profile">
                                    {
                                        companyProfileFields.map((field) => {
                                            return (
                                                    <div key={field.name} className={field.className}>
                                                        <h4>{field.label}</h4>
                                                        <p className={field.component === "input" ? "p-single-line" : "p-multi-line"}>
                                                            {getDisplayValue(field)}
                                                        </p>
                                                    </div>
                                            );
                                        })
                                    }
                                </div>
                        )}
                    </div>
                </div>
                <div className="nav-section">
                    <NavButtons prevUrl={"/"} nextUrl={"/workgroup"} disablePrevious={true}/>
                </div>
            </div>
    );
};