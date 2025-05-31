'use client';

import React, {useEffect, useState} from 'react';
import {
    getAllWorkGroups,
    createWorkGroup,
    updateWorkGroup,
    deleteWorkGroup,
} from '@/api/workgroup';
import {Header} from '@/components/Header/Header';
import {Footer} from '@/components/Footer/Footer';
import NavButtons from "@/components/NavButtons/NavButtons";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {Stack, UndoItem} from "@/types/stack";
import {keycloak} from "@/auth/keycloak";

export default function WorkGroupPage() {
    const [workGroups, setWorkGroups] = useState<WorkGroup[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editedWorkGroups, setEditedWorkGroups] = useState<WorkGroup[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const [undoStack] = useState(new Stack<UndoItem<WorkGroup>>());
    const [redoStack] = useState(new Stack<UndoItem<WorkGroup>>());

    const loadWorkGroups = async () => {
        try {
            //setLoading(true);
            const data = await getAllWorkGroups(keycloak.token ?? '');
            setWorkGroups(data);
        } catch (err) {
            setError('Fehler beim Laden des Kernteam');
        } finally {
            //setLoading(false);
        }
    };

    useEffect(() => {
        loadWorkGroups();
    }, []);

    const handleEditClick = () => {
        setEditedWorkGroups([...workGroups]);
        setIsEditing(true);
    };

    const handleFieldChange = (
            index: number,
            field: keyof WorkGroup,
            value: string | boolean
    ) => {
        const newEdited = [...editedWorkGroups];
        newEdited[index] = {...newEdited[index], [field]: value};
        setEditedWorkGroups(newEdited);
    };

    const handleDeleteRow = (index: number) => {
        const rowToDelete = editedWorkGroups[index];

        if (rowToDelete.id) {
            (async () => {
                try {
                    await deleteWorkGroup(rowToDelete.id, keycloak.token ?? '').then(() => {

                        undoStack.push({index: index, eventType: "delete", item: rowToDelete});

                        const newEdited = editedWorkGroups.filter((_, i) => i !== index);
                        setEditedWorkGroups(newEdited);

                        setWorkGroups(prev => prev.filter(row => row.id !== rowToDelete.id));
                    });

                } catch (err) {
                    console.error('Delete failed:', err);
                    setError('Zeile konnte nicht gelöscht werden.');
                    setTimeout(() => setError(null), 5000);
                }
            })();
        }
    };

    const handleAddRow = async () => {
        const newRow: WorkGroup = {
            last_name: '',
            first_name: '',
            function: '',
            department: '',
            comment: '',
            is_primarily_responsible: false,
        };
        await saveWorkGroupChanges(newRow, editedWorkGroups.length);
    };

    const isWorkGroupChanged = (original: WorkGroup, edited: WorkGroup): boolean => {
        return original.last_name !== edited.last_name ||
                original.first_name !== edited.first_name ||
                original.function !== edited.function ||
                original.department !== edited.department ||
                original.comment !== edited.comment ||
                original.is_primarily_responsible !== edited.is_primarily_responsible;
    };

    const handleFieldBlur = async (index: number) => {
        const editedRow = editedWorkGroups[index];
        await saveWorkGroupChanges(editedRow, index);
    };

    const handleCheckboxChange = async (index: number, checked: boolean) => {
        const editedRow = {...editedWorkGroups[index], is_primarily_responsible: checked};
        handleFieldChange(index, 'is_primarily_responsible', checked);
        await saveWorkGroupChanges(editedRow, index);
    };

    const saveWorkGroupChanges = async (editedRow: WorkGroup, index: number): Promise<void> => {
        try {
            if (editedRow.id) {
                const originalRow = workGroups.find(row => row.id === editedRow.id);

                if (originalRow && isWorkGroupChanged(originalRow, editedRow)) {
                    const updatedRow = await updateWorkGroup(editedRow.id, editedRow, keycloak.token ?? '');

                    if (updatedRow.id) {
                        undoStack.push({index: index, eventType: "update", item: originalRow});

                        setWorkGroups(prevGroups =>
                                prevGroups.map(row => row.id === editedRow.id ? updatedRow : row)
                        );
                    }
                }
            } else {
                const newRow = await createWorkGroup(editedRow, keycloak.token ?? '');

                if (newRow.id) {
                    undoStack.push({index: index, eventType: "add", item: newRow});

                    setEditedWorkGroups(prev => {
                        const updated = [...prev];
                        updated[index] = newRow;
                        return updated;
                    });

                    setWorkGroups(prev => [...prev, newRow]);
                }
            }
        } catch (err) {
            console.error('Error during save operation:', err);
            setError('Änderungen konnten nicht gespeichert werden. Bitte erneut versuchen.');
            setTimeout(() => setError(null), 5000);
        }
    };

    const handleDone = async () => {
        await loadWorkGroups().then(() => {
            setIsEditing(false);
            setEditedWorkGroups([]);
        }).catch((err) => {
            console.error('Error during save operation: ', err);
            setError('Änderungen konnten nicht gespeichert werden.');
        });
    };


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

    }, [editedWorkGroups]);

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
                        redoStack.push({index: index, eventType: "update", item: editedWorkGroups[index]});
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
                        undoStack.push({index: index, eventType: "update", item: editedWorkGroups[index]});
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

    const revertDelete = async (revertItem: UndoItem<WorkGroup>) => {
        const {index, eventType, item} = revertItem;

        setEditedWorkGroups(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 0, item);
            return newEdited;
        });

        if (item.id) {
            await createWorkGroup(item, keycloak.token ?? '');
            await loadWorkGroups();
        }
    };

    const revertAdd = async (revertItem: UndoItem<WorkGroup>) => {
        const {index, eventType, item} = revertItem;

        setEditedWorkGroups(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 1);
            return newEdited;
        });

        if (item.id) {
            await deleteWorkGroup(item.id, keycloak.token ?? '');
        }
    };

    const revertUpdate = async (revertItem: UndoItem<WorkGroup>) => {
        const {index, eventType, item} = revertItem;

        setEditedWorkGroups(prev => {
            const newEdited = [...prev];
            newEdited[index] = item;
            return newEdited;
        });

        if (item.id) {
            await updateWorkGroup(item.id, item, keycloak.token ?? '');
        }
    }

    return (
            <div className="min-h-screen flex flex-col">
                <Header area="Kernteam" step={0}/>
                <main className="flex-grow container mx-auto px-4 py-8">

                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-3xl font-bold">Kernteam</h1>
                        {!isEditing ? (
                                <button
                                        onClick={() => handleEditClick()}
                                        className="text-[var(--white)] bg-[var(--wilma-green)] hover:!bg-[var(--wilam-darker-green)] px-6 py-3 rounded-lg text-2xl font-medium shadow-md"
                                >
                                    Bearbeiten
                                </button>
                        ) : (
                                <div className="flex gap-4">
                                    <button
                                            onClick={handleDone}
                                            className="text-[var(--white)] bg-[var(--wilma-green)] hover:!bg-[var(--wilam-darker-green)]  px-6 py-3 rounded-lg text-2xl font-medium shadow-md"
                                            disabled={loading}
                                    >
                                        Fertig
                                    </button>
                                </div>
                        )}
                    </div>

                    {error && <div className="mb-4 text-[var(--red)]">{error}</div>}
                    {loading && <div className="mb-4">Lade...</div>}

                    {!isEditing ? (
                            <div>
                                <div className="max-h-[600px] overflow-y-auto">
                                    <table className="w-full rounded-lg border-collapse">
                                        <thead>
                                        <tr className="bg-[var(--wilma-green)] text-[var(--white)]">
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Nachname</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Vorname</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Funktion</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Abteilung</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Bemerkungen</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Hauptverantwortlich</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {workGroups.map((group, index) => (
                                                <tr key={group.id ?? index}>
                                                    <td className="border p-2 rounded min-w-[100px] h-[40px]">{group.last_name || "\u00A0"}</td>
                                                    <td className="border p-2 rounded min-w-[100px] h-[40px]">{group.first_name || "\u00A0"}</td>
                                                    <td className="border p-2 rounded min-w-[120px] h-[40px]">{group.function || "\u00A0"}</td>
                                                    <td className="border p-2 rounded min-w-[120px] h-[40px]">{group.department || "\u00A0"}</td>
                                                    <td className="border p-2 rounded min-w-[150px] h-[40px]">{group.comment || "\u00A0"}</td>
                                                    <td className="border p-2 rounded min-w-[80px] h-[40px] text-center">
                                                        {group.is_primarily_responsible ? "Ja" : "Nein"}
                                                    </td>
                                                </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                    ) : (
                            <div>
                                <div className="max-h-[600px] overflow-y-auto">
                                    <table className="w-full rounded-lg border-collapse">
                                        <thead>
                                        <tr className="bg-[var(--wilma-green)] text-[var(--white)]">
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Nachname</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Vorname</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Funktion</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Abteilung</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Bemerkungen</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Hauptverantwortlich</th>
                                            <th className="sticky top-0 z-10 bg-[var(--wilma-green)] border p-2 rounded">Löschen</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {editedWorkGroups.map((group, index) => (
                                                <tr key={group.id ?? index}>
                                                    <td className="border p-2 rounded">
                                                        <input
                                                                type="text"
                                                                value={group.last_name}
                                                                onChange={(e) => handleFieldChange(index, 'last_name', e.target.value)}
                                                                onBlur={() => handleFieldBlur(index)}
                                                                className="w-full p-1 border rounded"
                                                        />
                                                    </td>
                                                    <td className="border p-2 rounded">
                                                        <input
                                                                type="text"
                                                                value={group.first_name}
                                                                onChange={(e) => handleFieldChange(index, 'first_name', e.target.value)}
                                                                onBlur={() => handleFieldBlur(index)}
                                                                className="w-full p-1 border rounded"
                                                        />
                                                    </td>
                                                    <td className="border p-2 rounded">
                                                        <input
                                                                type="text"
                                                                value={group.function}
                                                                onChange={(e) => handleFieldChange(index, 'function', e.target.value)}
                                                                onBlur={() => handleFieldBlur(index)}
                                                                className="w-full p-1 border rounded"
                                                        />
                                                    </td>
                                                    <td className="border p-2 rounded">
                                                        <input
                                                                type="text"
                                                                value={group.department}
                                                                onChange={(e) => handleFieldChange(index, 'department', e.target.value)}
                                                                onBlur={() => handleFieldBlur(index)}
                                                                className="w-full p-1 border rounded"
                                                        />
                                                    </td>
                                                    <td className="border p-2 rounded">
                                                        <input
                                                                type="text"
                                                                value={group.comment}
                                                                onChange={(e) => handleFieldChange(index, 'comment', e.target.value)}
                                                                onBlur={() => handleFieldBlur(index)}
                                                                className="w-full p-1 border rounded"
                                                        />
                                                    </td>
                                                    <td className="border p-2 rounded text-center">
                                                        <input
                                                                type="checkbox"
                                                                checked={group.is_primarily_responsible}
                                                                onChange={(e) => handleCheckboxChange(index, e.target.checked)}
                                                                className="w-7 h-7"
                                                        />
                                                    </td>
                                                    <td className="border rounded p-2 text-center">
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
                                            className="text-[var(--white)] bg-[var(--wilma-green)] hover:!bg-[var(--wilam-darker-green)] px-6 py-3 rounded-lg text-2xl font-medium shadow-md"
                                    >
                                        Neue Zeile hinzufügen
                                    </button>
                                </div>
                            </div>
                    )}
                </main>
                <div className="w-full flex justify-center">
                    <NavButtons currProg={1} totalProg={1} prevUrl={"/companyprofile"}
                                nextUrl={"/stakeholder"}/>
                </div>
                <Footer/>
            </div>
    );
};