import React, {useEffect, useState} from "react";
import {Stack, UndoItem} from "@/types/stack";
import {keycloak} from "@/auth/keycloak";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import "@/components/GenericEditTable/GenericEditTable.css"


export interface ApiFunctions<T> {
    getAll: (token: string) => Promise<T[]>;
    create: (item: T, token: string) => Promise<T>;
    update: (id: number, item: T, token: string) => Promise<T>;
    delete: (id: number, token: string) => Promise<DeleteResponse>;
}

export interface ColumnDefinition<T> {
    key: keyof T;
    header: string;
    type: "string" | "boolean";
}

interface GenericEditTable<T> {
    title: string;
    columns: ColumnDefinition<T>[];
    api: ApiFunctions<T>;
    newItemFactory: () => T;
}

export default function GenericEditTable<T extends { id?: number }>({
                                                                        title,
                                                                        columns,
                                                                        api,
                                                                        newItemFactory,
                                                                    }: GenericEditTable<T>) {

    const [items, setItems] = useState<T[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editedItems, setEditedItems] = useState<T[]>([]);
    const [error, setError] = useState<string | null>(null);

    const [undoStack] = useState(new Stack<UndoItem<T>>());
    const [redoStack] = useState(new Stack<UndoItem<T>>());

    const loadItems = async () => {
        try {
            const data = await api.getAll(keycloak.token ?? '');
            setItems(data);
        } catch (err) {
            setError('Fehler beim Laden');
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    const handleEditClick = () => {
        setEditedItems([...items]);
        setIsEditing(true);
    };

    const handleFieldChange = (
            index: number,
            field: keyof T,
            value: string | boolean
    ) => {
        const newEdited = [...editedItems];
        newEdited[index] = {...newEdited[index], [field]: value};
        setEditedItems(newEdited);
    };

    const handleDeleteRow = async (index: number) => {
        const rowToDelete = editedItems[index];

        if (rowToDelete.id) {
            try {
                await api.delete(rowToDelete.id, keycloak.token ?? '');
                undoStack.push({index: index, eventType: "delete", item: rowToDelete});
                const newEdited = editedItems.filter((_, i) => i !== index);
                setEditedItems(newEdited);
                setItems(prev => prev.filter(row => row.id !== rowToDelete.id));
            } catch (err) {
                setError('Zeile konnte nicht gelöscht werden.');
                setTimeout(() => setError(null), 5000);
            }
        }
    };

    const handleAddRow = async () => {
        const newRow = newItemFactory();
        await saveChanges(newRow, editedItems.length);
    };

    const isItemChanged = (original: T, edited: T): boolean => {
        for (const col of columns) {
            if (original[col.key] !== edited[col.key]) {
                return true;
            }
        }
        return false;
    };

    const handleFieldBlur = async (index: number) => {
        const editedRow = editedItems[index];
        await saveChanges(editedRow, index);
    };

    const handleCheckboxChange = async (index: number, field: keyof T, checked: boolean) => {
        const editedRow = {...editedItems[index], is_primarily_responsible: checked};
        handleFieldChange(index, field, checked);
        await saveChanges(editedRow, index);
    };


    const saveChanges = async (editedRow: T, index: number): Promise<void> => {
        try {
            if (editedRow.id) {
                const originalRow = items.find(row => row.id === editedRow.id);

                if (originalRow && isItemChanged(originalRow, editedRow)) {
                    const updatedRow = await api.update(editedRow.id, editedRow, keycloak.token ?? '');

                    if (updatedRow.id) {
                        undoStack.push({index: index, eventType: "update", item: originalRow});

                        setItems(prevGroups =>
                                prevGroups.map(row => row.id === editedRow.id ? updatedRow : row)
                        );
                    }
                }
            } else {
                const newRow = await api.create(editedRow, keycloak.token ?? '');

                if (newRow.id) {
                    undoStack.push({index: index, eventType: "add", item: newRow});

                    setEditedItems(prev => {
                        const updated = [...prev];
                        updated[index] = newRow;
                        return updated;
                    });

                    setItems(prev => [...prev, newRow]);
                }
            }
        } catch (err) {
            console.error('Error during save operation:', err);
            setError('Änderungen konnten nicht gespeichert werden. Bitte erneut versuchen.');
            setTimeout(() => setError(null), 5000);
        }
    };

    const handleDone = async () => {
        try {
            await loadItems();
            setIsEditing(false);
            setEditedItems([]);
        } catch (e) {
            setError('Änderungen konnten nicht gespeichert werden.');
        }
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

    }, [editedItems]);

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
                        redoStack.push({index: index, eventType: "update", item: editedItems[index]});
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
                        undoStack.push({index: index, eventType: "update", item: editedItems[index]});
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

    const revertDelete = async (revertItem: UndoItem<T>) => {
        const {index, eventType, item} = revertItem;

        setEditedItems(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 0, item);
            return newEdited;
        });

        if (item.id) {
            await api.create(item, keycloak.token ?? '');
            await loadItems();
        }
    };

    const revertAdd = async (revertItem: UndoItem<T>) => {
        const {index, eventType, item} = revertItem;

        setEditedItems(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 1);
            return newEdited;
        });

        if (item.id) {
            await api.delete(item.id, keycloak.token ?? '');
        }
    };

    const revertUpdate = async (revertItem: UndoItem<T>) => {
        const {index, eventType, item} = revertItem;

        setEditedItems(prev => {
            const newEdited = [...prev];
            newEdited[index] = item;
            return newEdited;
        });

        if (item.id) {
            await api.update(item.id, item, keycloak.token ?? '');
        }
    }

    return (
            <div className="generic-table-container container">

                <div className="table-control">
                    <h2>{title}</h2>
                    {isEditing ?
                            <div className={"table-control-group"}>
                                <button className="control-button" onClick={handleDone}>Fertig</button>
                            </div>
                            :
                            <button onClick={handleEditClick} className="control-button">Bearbeiten</button>
                    }
                </div>

                <div className="table-section-view">
                    <table className={"table-view"}>
                        <thead>
                        <tr>
                            {columns.map(col => <th key={String(col.key)}>{col.header}</th>)}
                            {isEditing && <th key={"delete"}>Löschen</th>}
                        </tr>
                        </thead>
                        <tbody>
                        {(isEditing ? editedItems : items).map((item, index) => (
                                <tr key={item.id ?? index}>
                                    {columns.map(col => (
                                            <td key={String(col.key)}>
                                                {isEditing ? (

                                                        col.type === "boolean" ? (
                                                                <input
                                                                        type="checkbox"
                                                                        checked={!!item[col.key]}
                                                                        onChange={async (e) => handleCheckboxChange(index, col.key, e.target.checked)}
                                                                        className="table-edit-input"
                                                                />
                                                        ) : (
                                                                <input
                                                                        type="text"
                                                                        value={String(item[col.key] ?? '')}
                                                                        onChange={(e) => handleFieldChange(index, col.key, e.target.value)}
                                                                        onBlur={() => handleFieldBlur(index)}
                                                                        className="table-edit-input"
                                                                />
                                                        )

                                                ) : (
                                                        <p className={"text-display"}>{
                                                            col.type === "boolean"
                                                                    ? (item[col.key] ? "Ja" : "Nein")
                                                                    : String(item[col.key] || "\u00A0")
                                                        }</p>
                                                )}
                                            </td>
                                    ))}
                                    {isEditing && (
                                            <td className="text-center">
                                                <button onClick={() => handleDeleteRow(index)}>
                                                    <FontAwesomeIcon icon={faTrash}/>
                                                </button>
                                            </td>
                                    )}
                                </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
                {isEditing && (
                        <div className="add-entry">
                            <button onClick={handleAddRow} className="control-button">
                                <FontAwesomeIcon icon={faPlus}/>
                            </button>
                        </div>
                )
                }
            </div>
    );
}