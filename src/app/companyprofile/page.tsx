'use client';

import React, { useEffect, useState } from 'react';
import { getCompanyProfile, updateCompanyProfile } from "@/api/companyprofile";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import NavButtons from '@/components/NavButtons/NavButtons';

// Annahme: Es gibt immer nur ein CompanyProfile mit ID 1
const COMPANY_PROFILE_ID = 1;

const CompanyProfilePage: React.FC = () => {
    const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [formData, setFormData] = useState<CompanyProfile | null>(null);

    // Lade das CompanyProfile beim ersten Rendern
    useEffect(() => {
        const loadCompanyProfile = async () => {
            try {
                setLoading(true);
                const profile = await getCompanyProfile(COMPANY_PROFILE_ID);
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

    // Handler für Formularänderungen
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        // Konvertiere numerische Werte
        let processedValue: string | number = value;
        if (name === 'employee_count') {
            // Stellen sicher, dass die Mitarbeiteranzahl nicht negativ ist
            processedValue = parseInt(value) || 0;
            if (processedValue < 0) processedValue = 0;
        } else if (name === 'revenue') {
            // Stellen sicher, dass Umsatzsumme und Bilanzsumme nicht negativ sind
            processedValue = parseFloat(value) || 0;
            if (processedValue < 0) processedValue = 0;
        }

        setFormData(prev => prev ? { ...prev, [name]: processedValue } : null);
    };

    // Handler für das Speichern von Änderungen
    const handleSave = async () => {
        if (!formData) return;

        try {
            setLoading(true);
            const updatedProfile = await updateCompanyProfile(COMPANY_PROFILE_ID, formData);
            setCompanyProfile(updatedProfile);
            setIsEditing(false);
            setError(null);
        } catch (err) {
            setError('Fehler beim Speichern des Unternehmensprofils');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (value: number | null | undefined): string => {
        if (value === null || value === undefined) return '€0,00';
        return value.toLocaleString('de-DE', {
            style: 'currency',
            currency: 'EUR'
        });
    };

    // Handler für den Abbruch der Bearbeitung
    const handleCancel = () => {
        setFormData(companyProfile);
        setIsEditing(false);
    };

    if (loading && !companyProfile) {
        return (
                <div className="min-h-screen flex flex-col">
                    <Header area={"Unternehmensprofil"} step={0} />
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-center p-6 text-2xl">Lade Unternehmensprofil...</div>
                    </div>
                    <Footer />
                </div>
        );
    }

    if (error && !companyProfile) {
        return (
                <div className="min-h-screen flex flex-col">
                    <Header area={"Unternehmensprofil"} step={0} />
                    <div className="flex-grow flex items-center justify-center">
                        <div className="border-l-4 p-6 max-w-4xl mx-auto text-2xl" role="alert">
                            <p>{error}</p>
                        </div>
                    </div>
                    <Footer />
                </div>
        );
    }

    if (!companyProfile) {
        return (
                <div className="min-h-screen flex flex-col">
                    <Header area={"Unternehmensprofil"} step={0} />
                    <div className="flex-grow flex items-center justify-center">
                        <div className="text-center p-6 text-2xl">Kein Unternehmensprofil gefunden.</div>
                    </div>
                    <Footer />
                </div>
        );
    }

    return (
            <div className="min-h-screen flex flex-col">
                <Header area={"Unternehmensprofil"} step={0}/>

                <main className="flex-grow">
                    <div className="w-full max-w-7xl mx-auto px-8 py-10">
                        <div className="flex justify-between items-center mb-10">
                            <h1 className="text-5xl font-bold">Unternehmensprofil</h1>
                            {!isEditing ? (
                                    <button
                                            onClick={() => setIsEditing(true)}
                                            className="text-[var(--white)] bg-[var(--wilma-green)] hover:!text-[var(--wilma-grey)] px-10 py-5 rounded-lg text-2xl font-medium shadow-md"
                                    >
                                        Bearbeiten
                                    </button>
                            ) : (
                                    <div className="flex gap-4">
                                        <button
                                                onClick={handleSave}
                                                className="text-[var(--white)] bg-[var(--wilma-green)] hover:!text-[var(--wilma-grey)] px-10 py-5 rounded-lg text-2xl font-medium shadow-md"
                                                disabled={loading}
                                        >
                                            Speichern
                                        </button>
                                        <button
                                                onClick={handleCancel}
                                                className="text-[var(--white)] bg-[var(--red)] hover:!bg-[var(--red)] hover:!text-[var(--wilma-gray)] px-10 py-5 rounded-lg text-2xl font-medium shadow-md"
                                                disabled={loading}
                                        >
                                            Abbrechen
                                        </button>
                                    </div>
                            )}
                        </div>

                        {error && (
                                <div className="border-l-4 p-6 mb-10 text-2xl" role="alert">
                                    <p>{error}</p>
                                </div>
                        )}

                        {loading && isEditing && (
                                <div className="fixed inset-0 flex items-center justify-center z-50">
                                    <div className="p-8 rounded-lg shadow-xl">
                                        <p className="text-2xl">Speichere Änderungen...</p>
                                    </div>
                                </div>
                        )}

                        <div className="shadow-xl rounded-xl p-12">
                            {isEditing ? (
                                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="company_name"
                                                   className="block text-2xl font-medium mb-4">Unternehmensname</label>
                                            <input
                                                    id="company_name"
                                                    type="text"
                                                    name="company_name"
                                                    value={formData?.company_name || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="legal_form"
                                                   className="block text-2xl font-medium mb-4">Rechtsform</label>
                                            <input
                                                    id="legal_form"
                                                    type="text"
                                                    name="legal_form"
                                                    value={formData?.legal_form || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="employee_count"
                                                   className="block text-2xl font-medium mb-4">Mitarbeiteranzahl</label>
                                            <input
                                                    id="employee_count"
                                                    type="number"
                                                    name="employee_count"
                                                    value={formData?.employee_count || 0}
                                                    onChange={handleInputChange}
                                                    min="0"
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="revenue"
                                                   className="block text-2xl font-medium mb-4">Umsatzsumme
                                                (€)</label>
                                            <input
                                                    id="revenue"
                                                    type="number"
                                                    name="revenue"
                                                    value={formData?.revenue || 0}
                                                    onChange={handleInputChange}
                                                    min="0"
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    step="0.01"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="balance_sum"
                                                   className="block text-2xl font-medium mb-4">Bilanzsumme
                                                (€)</label>
                                            <input
                                                    id="balance_sum"
                                                    type="number"
                                                    name="balance_sum"
                                                    value={formData?.balance_sum || 0}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    step="0.01"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="industry"
                                                   className="block text-2xl font-medium mb-4">Branche</label>
                                            <input
                                                    id="industry"
                                                    type="text"
                                                    name="industry"
                                                    value={formData?.industry || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label htmlFor="sites"
                                                   className="block text-2xl font-medium mb-4">Sitz der Firma bzw.
                                                Standorte</label>
                                            <textarea
                                                    id="sites"
                                                    name="sites"
                                                    value={formData?.sites || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    rows={2}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label htmlFor="products_services"
                                                   className="block text-2xl font-medium mb-4">Produkte /
                                                Dienstleistungen</label>
                                            <textarea
                                                    id="products_services"
                                                    name="products_services"
                                                    value={formData?.products_services || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    rows={3}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label htmlFor="supply_chain"
                                                   className="block text-2xl font-medium mb-4">Lieferkette</label>
                                            <textarea
                                                    id="supply_chain"
                                                    name="supply_chain"
                                                    value={formData?.supply_chain || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    rows={3}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="certifications"
                                                   className="block text-2xl font-medium mb-4">Zertifizierungen</label>
                                            <textarea
                                                    id="certifications"
                                                    name="certifications"
                                                    value={formData?.certifications || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    rows={2}
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="awards"
                                                   className="block text-2xl font-medium mb-4">Auszeichnungen /
                                                Annerkennungen</label>
                                            <textarea
                                                    id="awards"
                                                    name="awards"
                                                    value={formData?.awards || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    rows={2}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label htmlFor="contact_information"
                                                   className="block text-2xl font-medium mb-4">Kontaktinformationen</label>
                                            <textarea
                                                    id="contact_information"
                                                    name="contact_information"
                                                    value={formData?.contact_information || ''}
                                                    onChange={handleInputChange}
                                                    className="w-full p-5 border-2 rounded-lg text-2xl"
                                                    rows={3}
                                            />
                                        </div>
                                    </form>
                            ) : (

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Unternehmensname</h3>
                                            <p className="mt-3 text-2xl bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.company_name}</p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Rechtsform</h3>
                                            <p className="mt-3 text-2xl bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.legal_form}</p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Mitarbeiteranzahl</h3>
                                            <p className="mt-3 text-2xl bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.employee_count}</p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Umsatzsumme</h3>
                                            <p className="mt-3 text-2xl bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">
                                                {formatCurrency(companyProfile.revenue)}
                                            </p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Bilanzsumme</h3>
                                            <p className="mt-3 text-2xl bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">
                                                {formatCurrency(companyProfile.balance_sum)}
                                            </p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Branche</h3>
                                            <p className="mt-3 text-2xl bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.industry}</p>
                                        </div>
                                        <div className="lg:col-span-2 mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Sitz der Firma
                                                bzw. Standorte</h3>
                                            <p className="mt-3 text-2xl whitespace-pre-line leading-relaxed bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.sites}</p>
                                        </div>
                                        <div className="lg:col-span-2 mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Produkte /
                                                Dienstleistungen</h3>
                                            <p className="mt-3 text-2xl whitespace-pre-line leading-relaxed bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.products_services}</p>
                                        </div>
                                        <div className="lg:col-span-2 mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Lieferkette</h3>
                                            <p className="mt-3 text-2xl whitespace-pre-line leading-relaxed bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.supply_chain}</p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Zertifizierungen</h3>
                                            <p className="mt-3 text-2xl whitespace-pre-line leading-relaxed bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.certifications}</p>
                                        </div>
                                        <div className="mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Auszeichnungen
                                                / Annerkennungen</h3>
                                            <p className="mt-3 text-2xl whitespace-pre-line leading-relaxed bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.awards}</p>
                                        </div>
                                        <div className="lg:col-span-2 mb-6">
                                            <h3 className="text-2xl font-bold text-[var(--wilma-green)]">Kontaktinformationen</h3>
                                            <p className="mt-3 text-2xl whitespace-pre-line leading-relaxed bg-gray-100 p-4 rounded-lg border-l-4 border-[var(--wilma-green)]">{companyProfile.contact_information}</p>
                                        </div>
                                    </div>
                            )}
                        </div>
                    </div>
                </main>
                <div className="w-full flex justify-center">
                    <NavButtons currProg={1} totalProg={1} prevUrl={"/"}
                                nextUrl={"/workgroup"} disablePrevious={true}/>
                </div>

                <Footer/>
            </div>
    );
};

export default CompanyProfilePage