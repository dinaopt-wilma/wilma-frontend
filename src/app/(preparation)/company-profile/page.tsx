'use client';

import React, {ChangeEvent, useEffect, useState} from 'react';
import {getCompanyProfile, updateCompanyProfile} from "@/api/preparation/companyProfile";
import NavButtons from '@/components/NavButtons/NavButtons';
import {keycloak} from "@/auth/keycloak";
import "@/app/(preparation)/company-profile/style.css"
import TextareaAutosize from "react-textarea-autosize";
import {companyProfileFields, FieldConfig} from "@/app/(preparation)/company-profile/fields";
import Dropdown from "@/components/Dropdown/Dropdown";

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
            }
        };

        loadCompanyProfile().then(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (formData && formData["voluntary_report"] !== undefined) {
            handleFieldBlur();
        }
    }, [formData?.["voluntary_report"]]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        const field = companyProfileFields.find(f => f.name === name);

        let processedValue: string | number = value;
        if (field?.type === 'number') {
            processedValue = Number(value) || 0;
            if (processedValue < 0) processedValue = 0;
            if (processedValue > 2147483647) processedValue = 2147483647;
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
                            // @ts-ignore
                            value={getInputValue(field)}
                    />
                </div>
        );
    };

    if (loading || !companyProfile || error) {
        return (
                <>
                    <div className="loading-state">
                        {loading && "Lade Unternehmensprofil..."}
                        {error}
                    </div>
                </>
        );
    }

    return (
            <div className="company-profile-page">
                <div className="company-profile-container">
                    <div className="profile-sidebar">
                        <div className="sidebar-field">
                            <label htmlFor={"voluntary_report"}>Angabe Berichtspflicht</label>
                            <Dropdown
                                    options={[
                                        {label: "Freiwillig", value: "Freiwillig"},
                                        {label: "Pflicht", value: "Pflicht"},
                                    ]}
                                    value={formData ? (formData["voluntary_report"] ? "Freiwillig" : "Pflicht") : "Freiwillig"}
                                    onChange={(option) => {
                                        setFormData(prev => prev ? {
                                            ...prev,
                                            "voluntary_report": option.value === "Freiwillig"
                                        } : null);
                                    }}
                            />
                        </div>
                    </div>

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