'use client';

import React, {ChangeEvent, ReactElement, useEffect, useState} from 'react';
import {getCompanyProfile, updateCompanyProfile} from "@/api/preparation/companyProfile";
import NavButtons from '@/components/NavButtons/NavButtons';
import {keycloak} from "@/auth/keycloak";
import "@/app/(preparation)/company-profile/style.css"
import TextareaAutosize from "react-textarea-autosize";
import {companyProfileFields, FieldConfig} from "@/app/(preparation)/company-profile/fields";
import Dropdown from "@/components/Dropdown/Dropdown";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import {Help} from "@/components/Help/Help";
import {useApiCall} from "@/hooks/useApiCall";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

export default function CompanyProfilePage() {
    const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
    const [formData, setFormData] = useState<CompanyProfile | null>(null);
    const call = useApiCall();

    const {status, data, reload} = useAsyncData(() => getCompanyProfile(keycloak.token ?? ''));

    const normalizeFieldValue = (field: FieldConfig | undefined, value: string): string | number => {
        if (field?.type !== 'number') {
            return value;
        }

        let processedValue = Number(value) || 0;

        if (processedValue < 0) processedValue = 0;
        if (processedValue > 2147483647) processedValue = 2147483647;

        return processedValue;
    };

    useEffect(() => {
        if (data) {
            setCompanyProfile(data);
            setFormData(data);
        }
    }, [data]);

    const normalizeFieldValue = (field: FieldConfig | undefined, value: string): string | number => {
        if (field?.type !== 'number') {
            return value;
        }

        let processedValue = Number(value) || 0;

        if (processedValue < 0) processedValue = 0;
        if (processedValue > 2147483647) processedValue = 2147483647;

        return processedValue;
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        const field = companyProfileFields.find(f => f.name === name);

        const processedValue = normalizeFieldValue(field, value);

        setFormData(prev => prev ? {...prev, [name]: processedValue} : null);
    };

    const handleFieldBlur = async (updatedData: CompanyProfile) => {
        if (JSON.stringify(updatedData) === JSON.stringify(companyProfile)) return;

        const res = await call(() => updateCompanyProfile(updatedData, keycloak.token ?? ''), 'Unternehmensprofil speichern');
        if (!res.ok) return;

        setCompanyProfile(res.data);
        setFormData(res.data);
    };

    const getInputValue = (field: FieldConfig) => {
        if (!formData) return '';
        const value = formData[field.name];
        return (field.type === 'number' && value === 0) ? '' : value || '';
    };

    const renderHelpMessage = (field: FieldConfig): string | ReactElement | null => {
        if (!field.help) return null;

        if (field.help.type === 'text') {
            return field.help.text;
        }

        return (
                <img
                        src={field.help.imageSrc}
                        alt={field.help.alt}
                        style={{
                            width: `min(90vw, ${field.help.maxWidth ?? 520}px)`,
                            height: "auto"
                        }}
                />
        );
    };

    const renderField = (field: FieldConfig) => {
        const commonProps = {
            id: field.name,
            name: field.name,
            onChange: handleInputChange
        };

        return (
                <div key={field.name} className="field-group">
                    <div className="field-label-with-help">
                        <label htmlFor={field.name}>{field.label}</label>
                        {field.help && (
                                <Help message={renderHelpMessage(field)!}/>
                        )}
                    </div>
                    <TextareaAutosize
                            {...commonProps}
                            placeholder={field.placeholder}
                            // @ts-ignore
                            value={getInputValue(field)}
                            onBlur={(e) => {
                                const normalizedValue = normalizeFieldValue(field, e.target.value);
                                const updatedData = {
                                    ...formData!,
                                    [e.target.name]: normalizedValue
                                } as CompanyProfile;

                                setFormData(updatedData);
                                handleFieldBlur(updatedData);
                            }}
                    />
                </div>
        );
    };

    const renderTabContent = (tabId: 'basic' | 'operations') => {
        return (
                <>
                    {companyProfileFields
                            .filter(field => field.tab === tabId)
                            .map(renderField)}
                </>
        );
    };

    const tabs: TabItem[] = [
        {
            label: "Basisinformationen",
            item: renderTabContent('basic')
        },
        {
            label: "Weitere Angaben",
            item: renderTabContent('operations')
        }
    ];

    return (
            <div className="company-profile-page">
                <DataState status={status} onRetry={reload}>
                    {status === 'ready' && companyProfile ? (
                            <div className="company-profile-container">
                                <div className="profile-sidebar">
                                    <div className="sidebar-field">
                                        <label htmlFor={"voluntary_report"}>Angabe Berichtspflicht</label>
                                        <Dropdown
                                                options={[
                                                    {label: "Freiwillig", value: "Freiwillig"},
                                                    {label: "Pflicht", value: "Pflicht"},
                                                ]}
                                                value={formData?.voluntary_report ? "Freiwillig" : "Pflicht"}
                                                onChange={(option) => {
                                                    const newData = {
                                                        ...formData!,
                                                        voluntary_report: option.value === "Freiwillig"
                                                    };
                                                    setFormData(newData);
                                                    handleFieldBlur(newData);
                                                }}
                                        />
                                    </div>
                                </div>

                                <div className="tabs-container">
                                    <TabMenu tabs={tabs}/>
                                </div>
                            </div>
                    ) : null}
                </DataState>

                <div className="nav-section">
                    <NavButtons prevUrl="/" nextUrl="/workgroup" disablePrevious={true}/>
                </div>
            </div>
    );
}