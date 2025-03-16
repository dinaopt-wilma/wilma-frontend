'use client';

import React, { useEffect, useState } from 'react';
import {
    getAllStakeholders,
    createStakeholder,
    updateStakeholder,
    deleteStakeholder,
} from '@/api/stakeholder';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import {Stakeholder,StakeholderCategory } from '@/types/stakeholder';
import NavButtons from "@/components/NavButtons/NavButtons";
import StakeholderMatrix from '@/components/Stakeholder/StakeholderMatrix';
import {faTrashCan} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";


export default function StakeholderPage() {
    const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editedStakeholders, setEditedStakeholders] = useState<Stakeholder[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    // Stakeholder laden
    const loadStakeholders = async () => {
        try {
            setLoading(true);
            const data = await getAllStakeholders();
            setStakeholders(data);
        } catch (err) {
            setError('Fehler beim Laden der Stakeholder');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStakeholders();
    }, []);

    // Wechsle in den Bearbeitungsmodus, kopiere die aktuellen Daten in den Editierzustand
    const handleEditClick = () => {
        setEditedStakeholders([...stakeholders]);
        setIsEditing(true);
    };

    // Ändert ein Feld in einer Zeile im Editiermodus
    const handleFieldChange = (
        index: number,
        field: keyof Stakeholder,
        value: any
    ) => {
    const newEdited = [...editedStakeholders];

    // Konvertiere numerische Felder
    if (field === 'impact' || field === 'interest') {
        // Wert in eine Zahl umwandeln
        let numValue = Number(value);

        // Begrenze den Wert auf den Bereich 1-5
        if (numValue < 1) numValue = 1;
        if (numValue > 5) numValue = 5;

        newEdited[index] = { ...newEdited[index], [field]: numValue };
    } else {
        newEdited[index] = { ...newEdited[index], [field]: value };
    }

    setEditedStakeholders(newEdited);
};

    // Entfernt eine Zeile aus dem Editierzustand
    const handleDeleteRow = (index: number) => {
        const newEdited = editedStakeholders.filter((_, i) => i !== index);
        setEditedStakeholders(newEdited);
    };

    // Fügt eine neue Zeile hinzu
    const handleAddRow = () => {
        const newRow: Stakeholder = {
            type: '',
            category: StakeholderCategory.INTERNAL,
            impact: 1,
            interest: 1,
            reason: '',
        };
        setEditedStakeholders([...editedStakeholders, newRow]);
    };

    // Speichern aller Änderungen
    const handleSave = async () => {
        setLoading(true);
        try {
            // Ermitteln, welche Zeilen gelöscht wurden
            const editedIds = editedStakeholders.filter((row) => row.id).map((row) => row.id);
            const deletedRows = stakeholders.filter(
                    (row) => row.id && !editedIds.includes(row.id)
            );
            for (const row of deletedRows) {
                if (row.id) {
                    await deleteStakeholder(row.id);
                }
            }

            // Bestehende Zeilen nur updaten, wenn sie tatsächlich geändert wurden
            // oder neue Zeilen anlegen (nur wenn mindestens ein Feld ausgefüllt ist)
            for (const row of editedStakeholders) {
                if (row.id) {
                    // Finde die ursprüngliche Version dieser Zeile
                    const originalRow = stakeholders.find(s => s.id === row.id);

                    // Prüfe, ob sich die Zeile tatsächlich geändert hat
                    if (originalRow && (
                            originalRow.type !== row.type ||
                            originalRow.category !== row.category ||
                            originalRow.impact !== row.impact ||
                            originalRow.interest !== row.interest ||
                            originalRow.reason !== row.reason
                    )) {
                        await updateStakeholder(row.id, row);
                    }
                } else {
                    // Prüfe, ob mindestens ein Feld nicht leer ist
                    if (
                            row.type.trim() ||
                            row.reason.trim() ||
                            row.impact > 0 ||
                            row.interest > 0
                    ) {
                        await createStakeholder(row);
                    }
                }
            }

            // Neu laden und den Bearbeitungsmodus verlassen
            await loadStakeholders();
            setIsEditing(false);
            setEditedStakeholders([]);
        } catch (err) {
            console.error(err);
            setError('Fehler beim Speichern der Änderungen');
        }
        setLoading(false);
    };

    // Änderungen verwerfen
    const handleCancel = () => {
        setIsEditing(false);
        setEditedStakeholders([]);
    };

    const translatedCategory = (category: StakeholderCategory) => {
        switch (category) {
            case StakeholderCategory.INTERNAL:
                return 'intern';
            case StakeholderCategory.EXTERNAL:
                return 'extern';
            case StakeholderCategory.QUIET:
                return 'still';
            default:
                return category;
        }
    }

    return (
            <div className="min-h-screen flex flex-col">
                <Header area="Stakeholder" step={0}/>
                <main className="flex-grow container mx-auto px-4 py-8 flex flex-col md:flex-row">
                    {/* Linke Hälfte für die Tabelle */}
                    <div className="w-full md:w-1/2 pr-0 md:pr-4 mb-8 md:mb-0">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-3xl font-bold">Stakeholder</h1>
                            {!isEditing && (
                                    <button
                                            onClick={handleEditClick}
                                            className="bg-[var(--wilma-green)] text-white px-4 py-2 rounded"
                                    >
                                        Bearbeiten
                                    </button>
                            )}
                        </div>
                        {error && <div className="mb-4 text-red-500">{error}</div>}
                        {loading && <div className="mb-4">Lade...</div>}

                        {/* Ansichtsmodus */}
                        {!isEditing ? (
                                <div className="max-h-[600px] overflow-y-auto">
                                    <table className="w-full rounded-lg border-collapse">
                                        <thead>
                                        <tr className="bg-[var(--wilma-green)] text-white">
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Typ</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Kategorie</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Einfluss</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Interesse</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Begründung</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {stakeholders.map((stakeholder, index) => (
                                                <tr key={stakeholder.id ?? index}>
                                                    <td className="border p-2 rounded">{stakeholder.type}</td>
                                                    <td className="border p-2 rounded">{translatedCategory(stakeholder.category)}</td>
                                                    <td className="border p-2 rounded">{stakeholder.impact}</td>
                                                    <td className="border p-2 rounded">{stakeholder.interest}</td>
                                                    <td className="border p-2 rounded">{stakeholder.reason}</td>
                                                </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                        ) : (
                                // Bearbeitungsmodus
                                <div>
                                    <div className="max-h-[600px] overflow-y-auto">
                                        <table className="w-full rounded-lg border-collapse">
                                            <thead className="top-0 z-10">
                                            <tr className="bg-[var(--wilma-green)] text-white">
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Typ</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Kategorie</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Einfluss</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Interesse</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Begründung</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Löschen</th>
                                            </tr>
                                            </thead>
                                            <tbody>
                                            {editedStakeholders.map((stakeholder, index) => (
                                                    <tr key={stakeholder.id ?? index}>
                                                        <td className="border p-2 rounded">
                                                            <input
                                                                    type="text"
                                                                    value={stakeholder.type}
                                                                    onChange={(e) =>
                                                                            handleFieldChange(index, 'type', e.target.value)
                                                                    }
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="border p-2 rounded">
                                                            <select
                                                                    value={stakeholder.category}
                                                                    onChange={(e) =>
                                                                            handleFieldChange(index, 'category', e.target.value)
                                                                    }
                                                                    className="w-full p-1 border rounded"
                                                            >
                                                                <option value={StakeholderCategory.INTERNAL}>intern</option>
                                                                <option value={StakeholderCategory.EXTERNAL}>extern</option>
                                                                <option value={StakeholderCategory.QUIET}>still</option>
                                                            </select>
                                                        </td>
                                                        <td className="border p-2 rounded">
                                                            <input
                                                                    type="number"
                                                                    min="1"
                                                                    max="5"
                                                                    step="1"
                                                                    value={stakeholder.impact}
                                                                    onChange={(e) =>
                                                                            handleFieldChange(index, 'impact', e.target.value)
                                                                    }
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="border p-2 rounded">
                                                            <input
                                                                    type="number"
                                                                    min="1"
                                                                    max="5"
                                                                    step="1"
                                                                    value={stakeholder.interest}
                                                                    onChange={(e) =>
                                                                            handleFieldChange(index, 'interest', e.target.value)
                                                                    }
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="border p-2 rounded">
                                                            <input
                                                                    type="text"
                                                                    value={stakeholder.reason}
                                                                    onChange={(e) =>
                                                                            handleFieldChange(index, 'reason', e.target.value)
                                                                    }
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="p-2 text-center">
                                                            <button
                                                                    onClick={() => handleDeleteRow(index)}
                                                                    className="text-xl"
                                                            >
                                                                <FontAwesomeIcon icon={faTrashCan}/>
                                                            </button>
                                                        </td>
                                                    </tr>
                                            ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between">
                                        <button
                                                onClick={handleAddRow}
                                                className="bg-[var(--wilma-green)] text-white px-4 py-2 rounded"
                                        >
                                            Neuen Stakeholder hinzufügen
                                        </button>
                                        <div className="flex gap-4">
                                            <button
                                                    onClick={handleCancel}
                                                    className="bg-red-500 text-white px-4 py-2 rounded"
                                            >
                                                Abbrechen
                                            </button>
                                            <button
                                                    onClick={handleSave}
                                                    className="bg-[var(--wilma-green)] text-white px-4 py-2 rounded"
                                            >
                                                Speichern
                                            </button>
                                        </div>
                                    </div>
                                </div>
                        )}
                    </div>

                    <div className="w-1/2 pl-4">
                        <h1 className="text-3xl font-bold mb-4">Stakeholder-Matrix</h1>
                        <div className="h-full">
                            <StakeholderMatrix stakeholders={stakeholders}/>
                        </div>
                    </div>
                </main>
                <div className="w-full flex justify-center">
                    <NavButtons currProg={1} totalProg={1} prevUrl={"/workgroup"}
                                nextUrl={"/topics"}/>
                </div>
                <Footer/>
            </div>
    );
};