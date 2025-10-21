'use client';

import React, {ChangeEvent, useEffect, useState} from 'react';
import {getCompanyProfile, updateCompanyProfile} from "@/api/preparation/companyprofile";
import NavButtons from '@/components/NavButtons/NavButtons';
import {keycloak} from "@/auth/keycloak";
import "@/app/(preparation)/companyprofile/style.css"
import {Header} from "@/components/Header/Header";
import TextareaAutosize from "react-textarea-autosize";
import {companyProfileFields, FieldConfig} from "@/app/(preparation)/companyprofile/fields";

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
            }
        };

        loadCompanyProfile().then(() => setLoading(false));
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
                    <TextareaAutosize
                            {...commonProps}
                            placeholder={field.placeholder}
                            value={getInputValue(field)}
                    />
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