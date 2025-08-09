'use client';

import React, {useEffect, useState} from 'react';
import {
    getAllStakeholders,
    createStakeholder,
    updateStakeholder,
    deleteStakeholder,
} from '@/api/stakeholder';
import {Header} from '@/components/Header/Header';
import {Footer} from '@/components/Footer/Footer';
import {Stakeholder, StakeholderCategory} from '@/types/stakeholder';
import NavButtons from "@/components/NavButtons/NavButtons";
import StakeholderMatrix from '@/components/Stakeholder/StakeholderMatrix';
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {Stack, UndoItem} from "@/types/stack";
import {keycloak} from "@/auth/keycloak";
import {Help} from "@/components/Help/Help";
import "@/app/stakeholder/Stakeholder.css";

const helpMessages = {
    "interesse": "Der Grad, in dem ein Stakeholder von den Ergebnissen des Projekts betroffen ist und welche Erwartungen er an das Projekt hat.",
    "einfluss": "Die Fähigkeit eines Stakeholders, Entscheidungen zu beeinflussen oder Ressourcen bereitzustellen, die für das Projekt relevant sind."
}

export default function StakeholderPage() {
    const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editedStakeholders, setEditedStakeholders] = useState<Stakeholder[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [lastSavedStakeholders, setLastSavedStakeholders] = useState<Stakeholder[]>([]);

    const [undoStack] = useState(new Stack<UndoItem<Stakeholder>>());
    const [redoStack] = useState(new Stack<UndoItem<Stakeholder>>());

    const loadStakeholders = async () => {
        try {
            //setLoading(true);
            const data = await getAllStakeholders(keycloak.token ?? '');
            setStakeholders(data);
        } catch (err) {
            setError('Fehler beim Laden der Stakeholder');
        } finally {
            //setLoading(false);
        }
    };

    useEffect(() => {
        loadStakeholders();
    }, []);

    const handleEditClick = () => {
        const stakeholdersCopy = JSON.parse(JSON.stringify(stakeholders));
        setEditedStakeholders(stakeholdersCopy);
        setLastSavedStakeholders(stakeholdersCopy);
        setIsEditing(true);
    };

    const handleFieldChange = (
            index: number,
            field: keyof Stakeholder,
            value: any
    ) => {
        const newEdited = [...editedStakeholders];

        if (field === 'impact' || field === 'interest') {
            let numValue = Number(value);

            if (numValue < 1) numValue = 1;
            if (numValue > 5) numValue = 5;

            newEdited[index] = {...newEdited[index], [field]: numValue};
        } else {
            newEdited[index] = {...newEdited[index], [field]: value};
        }

        setEditedStakeholders(newEdited);
    };

    const handleCategoryChange = async (index: number, value: string) => {
        handleFieldChange(index, 'category', value);

        const currentStakeholder = {
            ...editedStakeholders[index],
            category: value as StakeholderCategory
        };

        const savedStakeholder = lastSavedStakeholders[index];

        const hasChanges = !savedStakeholder ||
                currentStakeholder.category !== savedStakeholder.category;

        if (hasChanges) {
            if (savedStakeholder) {
                undoStack.push({index: index, eventType: 'update', item: savedStakeholder});
            }
            await saveStakeholder(currentStakeholder, index);
        }
    };

    const handleDeleteRow = async (index: number) => {
        const stakeholderToDelete = editedStakeholders[index];

        undoStack.push({index: index, eventType: 'delete', item: stakeholderToDelete});

        if (stakeholderToDelete.id) {
            try {
                await deleteStakeholder(stakeholderToDelete.id, keycloak.token ?? '');
            } catch (err) {
                console.error(err);
                setError('Fehler beim Löschen des Stakeholders');
                return;
            }
        }

        const newEdited = editedStakeholders.filter((_, i) => i !== index);
        setEditedStakeholders(newEdited);

        const newLastSaved = lastSavedStakeholders.filter((_, i) => i !== index);
        setLastSavedStakeholders(newLastSaved);
    };

    const handleAddRow = async () => {
        const newRow: Stakeholder = {
            type: '',
            category: StakeholderCategory.INTERNAL,
            impact: 1,
            interest: 1,
            reason: '',
        };
        await saveStakeholder(newRow, editedStakeholders.length);
    };

    const handleDone = async () => {
        await loadStakeholders().then(() => {
            setIsEditing(false);
            setEditedStakeholders([]);
            setLastSavedStakeholders([]);
        }).catch((err) => {
            console.error('Error during save operation: ', err);
            setError('Änderungen konnten nicht gespeichert werden.');
        });

    };

    const handleBlur = async (index: number) => {
        const currentStakeholder = editedStakeholders[index];
        const savedStakeholder = lastSavedStakeholders[index];

        const hasChanges = !savedStakeholder ||
                currentStakeholder.type !== savedStakeholder.type ||
                currentStakeholder.category !== savedStakeholder.category ||
                currentStakeholder.impact !== savedStakeholder.impact ||
                currentStakeholder.interest !== savedStakeholder.interest ||
                currentStakeholder.reason !== savedStakeholder.reason;

        if (hasChanges) {
            if (savedStakeholder) {
                undoStack.push({index: index, eventType: 'update', item: savedStakeholder});
            }
            await saveStakeholder(currentStakeholder, index);
        }
    };

    const saveStakeholder = async (stakeholder: Stakeholder, index: number) => {
        try {
            if (stakeholder.id) {
                await updateStakeholder(stakeholder.id, stakeholder, keycloak.token ?? '');

                const newLastSaved = [...lastSavedStakeholders];
                newLastSaved[index] = {...stakeholder};
                setLastSavedStakeholders(newLastSaved);
            } else {
                if (
                        stakeholder.type.trim() ||
                        stakeholder.reason.trim() ||
                        stakeholder.impact > 0 ||
                        stakeholder.interest > 0
                ) {
                    const newStakeholder = await createStakeholder(stakeholder, keycloak.token ?? '');

                    if (newStakeholder.id) {
                        undoStack.push({index: index, eventType: "add", item: newStakeholder});

                        const newEdited = [...editedStakeholders];
                        newEdited[index] = newStakeholder;
                        setEditedStakeholders(newEdited);

                        const newLastSaved = [...lastSavedStakeholders];
                        newLastSaved[index] = {...newStakeholder};
                        setLastSavedStakeholders(newLastSaved);
                    }
                }
            }
        } catch (err) {
            console.error(err);
            setError('Fehler beim Speichern des Stakeholders');
        }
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


    {/* Undo */
    }

    useEffect(() => {
        const handleKeyDown = async (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                e.preventDefault();

                await handleUndo();
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
                e.preventDefault();

                await handleRedo();
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        }
    }, [editedStakeholders]);

    const handleUndo = async () => {
        if (!undoStack.isEmpty()) {
            const undoItem = undoStack.pop();

            if (undoItem) {
                const {index, eventType, item} = undoItem;
                switch (eventType) {
                    case "delete": {
                        await revertDelete(undoItem);
                        redoStack.push({index: index, eventType: "add", item: item});

                        break;
                    }
                    case "add": {
                        await revertAdd(undoItem);
                        redoStack.push({index: index, eventType: "delete", item: item});

                        break;
                    }
                    case "update": {
                        redoStack.push({index: index, eventType: "update", item: editedStakeholders[index]});
                        await revertUpdate(undoItem);

                        break;
                    }
                    default: {
                        console.error("Unknown event type");
                        setError("Fehler beim Rückgängigmachen der Aktion");

                        break;
                    }
                }
            }
        }
    };

    const handleRedo = async () => {
        if (!redoStack.isEmpty()) {
            const redoItem = redoStack.pop();

            if (redoItem) {
                const {index, eventType, item} = redoItem;
                switch (eventType) {
                    case "delete": {
                        await revertDelete(redoItem);
                        undoStack.push({index: index, eventType: "add", item: item});

                        break;
                    }
                    case "add": {
                        await revertAdd(redoItem);
                        undoStack.push({index: index, eventType: "delete", item: item});

                        break;
                    }
                    case "update": {
                        undoStack.push({index: index, eventType: "update", item: editedStakeholders[index]});
                        await revertUpdate(redoItem);

                        break;
                    }
                    default: {
                        console.error("Unknown event type");
                        setError("Fehler beim Rückgängigmachen der Aktion");

                        break;
                    }
                }
            }
        }
    };

    const revertDelete = async (revertItem: UndoItem<Stakeholder>) => {
        const {index, eventType, item} = revertItem;

        setEditedStakeholders(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 0, item);
            return newEdited;
        });

        await createStakeholder(item, keycloak.token ?? '');
        await loadStakeholders();
    };

    const revertAdd = async (revertItem: UndoItem<Stakeholder>) => {
        const {index, eventType, item} = revertItem;

        setEditedStakeholders(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 1);
            return newEdited;
        });

        if (item.id) {
            await deleteStakeholder(item.id, keycloak.token ?? '');
        }
    };

    const revertUpdate = async (revertItem: UndoItem<Stakeholder>) => {
        const {index, eventType, item} = revertItem;

        setEditedStakeholders(prev => {
            const newEdited = [...prev];
            newEdited[index] = item;
            return newEdited;
        })

        if (item.id) {
            await updateStakeholder(item.id, item, keycloak.token ?? '');
        }
    };


    return (
            <div className="min-h-screen flex flex-col">
                <Header area="Stakeholder" step={0}/>
                <main className="flex-grow container mx-auto px-4 py-8 flex flex-col md:flex-row">
                    <div className="w-full md:w-1/2 pr-0 md:pr-4 mb-8 md:mb-0">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-3xl font-bold">Stakeholder</h1>
                            {!isEditing ? (
                                    <button
                                            onClick={handleEditClick}
                                            className="text-[var(--white)] bg-[var(--wilma-green)] hover:!bg-[var(--wilam-darker-green)] px-6 py-3 rounded-lg text-2xl font-medium shadow-md"
                                    >
                                        Bearbeiten
                                    </button>
                            ) : (
                                    <div className="flex gap-4">
                                        <button
                                                onClick={handleDone}
                                                className="text-[var(--white)] bg-[var(--wilma-green)] hover:!bg-[var(--wilam-darker-green)]  px-6 py-3 rounded-lg text-2xl font-medium shadow-md"
                                        >
                                            Fertig
                                        </button>
                                    </div>
                            )}
                        </div>
                        {error && <div className="mb-4 text-[var(--red)]">{error}</div>}
                        {loading && <div className="mb-4">Lade...</div>}

                        {!isEditing ? (
                                <div className="max-h-[600px] overflow-y-auto">
                                    <table className="w-full rounded-lg border-collapse">
                                        <thead>
                                        <tr className="bg-[var(--wilma-green)] text-[var(--white)]">
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Typ</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Kategorie</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">
                                                <span className="help-I-tableheader">
                                                    Einfluss <Help message={helpMessages.einfluss}/>
                                                </span>
                                            </th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">
                                                <span className="help-I-tableheader">
                                                    Interesse <Help message={helpMessages.interesse}/>
                                                </span>
                                            </th>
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
                                <div>
                                    <div className="max-h-[600px] overflow-y-auto">
                                        <table className="w-full rounded-lg border-collapse">
                                            <thead className="top-0 z-10">
                                            <tr className="bg-[var(--wilma-green)] text-[var(--white)]">
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Typ</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Kategorie</th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">
                                                    <span className="help-I-tableheader">
                                                        Einfluss <Help message={helpMessages.einfluss}/>
                                                    </span>
                                                </th>
                                                <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">
                                                    <span className="help-I-tableheader">
                                                        Interesse <Help message={helpMessages.interesse}/>
                                                    </span>
                                                </th>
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
                                                                    onChange={(e) => handleFieldChange(index, 'type', e.target.value)}
                                                                    onBlur={() => handleBlur(index)}
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="border p-2 rounded">
                                                            <select
                                                                    value={stakeholder.category}
                                                                    onChange={(e) => handleCategoryChange(index, e.target.value)}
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
                                                                    onChange={(e) => handleFieldChange(index, 'impact', e.target.value)}
                                                                    onBlur={() => handleBlur(index)}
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
                                                                    onChange={(e) => handleFieldChange(index, 'interest', e.target.value)}
                                                                    onBlur={() => handleBlur(index)}
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="border p-2 rounded">
                                                            <input
                                                                    type="text"
                                                                    value={stakeholder.reason}
                                                                    onChange={(e) => handleFieldChange(index, 'reason', e.target.value)}
                                                                    onBlur={() => handleBlur(index)}
                                                                    className="w-full p-1 border rounded"
                                                            />
                                                        </td>
                                                        <td className="p-2 text-center">
                                                            <button
                                                                    onClick={() => handleDeleteRow(index)}
                                                                    className="text-xl"
                                                            >
                                                                <FontAwesomeIcon icon={faTrash}/>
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
                                                className="text-[var(--white)] bg-[var(--wilma-green)] hover:!bg-[var(--wilam-darker-green)]  px-6 py-3 rounded-lg text-2xl font-medium shadow-md"
                                        >
                                            Neuen Stakeholder hinzufügen
                                        </button>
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