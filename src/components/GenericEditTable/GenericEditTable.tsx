import React, {useEffect, useRef, useState} from "react";
import {Stack, UndoItem} from "@/types/stack";
import {keycloak} from "@/auth/keycloak";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGripLines, faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import "@/components/GenericEditTable/GenericEditTable.css"
import TextareaAutosize from "react-textarea-autosize";
import Dropdown from "@/components/Dropdown/Dropdown";
import {useDragAndDrop} from "@/hooks/DragAndDrop";
import {useApiCall} from "@/hooks/useApiCall";
import {useToast} from "@/providers/ToastProvider";
import type {Result} from "@/types/apiResult";
import {DataState} from "@/components/DataState/DataState";
import type {AsyncStatus} from "@/hooks/useAsyncData";


export interface ApiFunctions<T> {
    getAll: (token: string) => Promise<Result<T[]>>;
    create?: (item: T, token: string) => Promise<Result<T>>;
    update: (id: number, item: T, token: string) => Promise<Result<T>>;
    delete?: (id: number, token: string) => Promise<Result<void>>;
}

export interface ColumnDefinition<T> {
    key: keyof T;
    header: React.ReactNode;
    type: "string" | "boolean" | "number" | "dropdown";
    displayOnly?: boolean;
    min?: number;
    max?: number;
    dropdownOptions?: { value: string | number; label: string }[];
    placeholder?: string;
    width?: number;
    align?: 'left' | 'center' | 'right';
}

interface DraggableConfig<T> {
    orderKey: keyof T;
    onReorder: (orderedIds: number[], token: string) => Promise<Result<void>>;
}

interface GenericEditTable<T> {
    title: string | React.ReactElement<any>;
    columns: ColumnDefinition<T>[];
    api: ApiFunctions<T>;
    newItemFactory?: () => T;
    onItemsChange?: (items: T[]) => void;
    sortConfig?: (a: T, b: T) => number;
    draggable?: DraggableConfig<T>;
    showRowNumbers?: boolean;
}

export default function GenericEditTable<T extends { id?: number }>({
                                                                        title,
                                                                        columns,
                                                                        api,
                                                                        newItemFactory,
                                                                        onItemsChange,
                                                                        sortConfig,
                                                                        draggable,
                                                                        showRowNumbers,
                                                                    }: GenericEditTable<T>) {

    const [items, setItems] = useState<T[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editedItems, setEditedItems] = useState<T[]>([]);
    const [loadStatus, setLoadStatus] = useState<AsyncStatus>('loading');

    const call = useApiCall();
    const {showError} = useToast();

    const [undoStack] = useState(new Stack<UndoItem<T>>());
    const [redoStack] = useState(new Stack<UndoItem<T>>());

    useEffect(() => {
        const definedWidths = columns
                .map(col => col.width)
                .filter((w): w is number => w !== undefined);
        if (definedWidths.length > 0) {
            const total = definedWidths.reduce((sum, w) => sum + w, 0);
            if (total > 100) {
                showError(`Konfigurationsfehler: Die Summe der Spaltenbreiten beträgt ${total}% und überschreitet 100%.`);
            }
        }
    }, [columns]);

    const firstInputRefs = useRef<(HTMLInputElement | HTMLTextAreaElement | null)[]>([]);

    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
    const [dragOverPosition, setDragOverPosition] = useState<'top' | 'bottom'>('top');

    const {
        draggedItem,
        handleDragStart,
        handleDragOver,
        handleDragEnd,
        isDragging,
    } = useDragAndDrop<T & { id: number | null }>({
        onItemUpdate: async () => {
        },
        getItemType: () => 'row',
    });

    const sortByOrderKey = (arr: T[]): T[] =>
            [...arr].sort((a, b) => (Number(a[draggable!.orderKey]) || 0) - (Number(b[draggable!.orderKey]) || 0));

    const loadItems = async () => {
        setLoadStatus('loading');
        const res = await api.getAll(keycloak.token ?? '');
        if (res.ok) {
            setItems(draggable ? sortByOrderKey(res.data) : res.data);
            setLoadStatus('ready');
        } else {
            setLoadStatus('error');
        }
    };

    useEffect(() => {
        loadItems();
    }, []);

    useEffect(() => {
        onItemsChange?.(items);
    }, [items]);

    const handleEditClick = () => {
        setEditedItems(
                draggable ? sortByOrderKey(items)
                        : sortConfig ? [...items].sort(sortConfig)
                                : [...items]
        );
        setIsEditing(true);
    };

    const handleFieldChange = (
            index: number,
            field: keyof T,
            value: string | boolean | number
    ) => {
        const newEdited = [...editedItems];
        newEdited[index] = {...newEdited[index], [field]: value};
        setEditedItems(newEdited);
    };

    const handleDropdownChange = async (
            index: number,
            field: keyof T,
            value: string | number
    ) => {
        const newEdited = [...editedItems];
        const updatedRow = {...newEdited[index], [field]: value};
        newEdited[index] = updatedRow;
        setEditedItems(newEdited);
        await saveChanges(updatedRow, index);
    }

    const handleDeleteRow = async (index: number) => {
        if (!api.delete) return;
        const rowToDelete = editedItems[index];

        if (rowToDelete.id) {
            const id = rowToDelete.id;
            const res = await call(() => api.delete!(id, keycloak.token ?? ''), 'Zeile löschen');
            if (!res.ok) return;
            undoStack.push({index: index, eventType: "delete", item: rowToDelete});
            const newEdited = editedItems.filter((_, i) => i !== index);
            setEditedItems(newEdited);
            setItems(prev => prev.filter(row => row.id !== rowToDelete.id));
        }
    };

    const handleAddRow = async () => {
        if (!newItemFactory) return;
        const newRow = newItemFactory();
        const newIndex = editedItems.length;

        setEditedItems(prev => [...prev, newRow]);
        await saveChanges(newRow, newIndex);

        setTimeout(() => {
            const inputElement = firstInputRefs.current[newIndex];
            if (inputElement) {
                inputElement.focus();
            }
        }, 100);
    };

    const isItemChanged = (original: T, edited: T): boolean => {
        for (const col of columns) {
            if (original[col.key] !== edited[col.key]) return true;
        }
        return false;
    };

    const handleFieldBlur = async (index: number) => {
        const editedRow = editedItems[index];
        await saveChanges(editedRow, index);
    };

    const handleNumberChange = async (index: number, field: keyof T, value: string, min?: number, max?: number) => {
        let numValue: number;

        if (value === "") {
            numValue = 0;
        } else {
            numValue = Number(value);
            if (min !== undefined && numValue < min) numValue = min;
            if (max !== undefined && numValue > max) numValue = max;
        }

        handleFieldChange(index, field, numValue);
    };

    const handleCheckboxChange = async (index: number, field: keyof T, checked: boolean) => {
        const editedRow = {...editedItems[index], [field]: checked};
        handleFieldChange(index, field, checked);
        await saveChanges(editedRow, index);
    };

    const saveChanges = async (editedRow: T, index: number): Promise<void> => {
        if (editedRow.id) {
            const id = editedRow.id;
            const originalRow = items.find(row => row.id === id);

            if (originalRow && isItemChanged(originalRow, editedRow)) {
                const res = await call(() => api.update(id, editedRow, keycloak.token ?? ''), 'Änderungen speichern');
                if (!res.ok) return;
                const updatedRow = res.data;

                if (updatedRow.id) {
                    undoStack.push({index, eventType: 'update', item: originalRow});
                    setEditedItems(prev => {
                        const updated = [...prev];
                        updated[index] = {...prev[index], ...updatedRow};
                        return updated;
                    });
                    setItems(prev => prev.map(row => row.id === id ? {...row, ...updatedRow} : row));
                }
            }
        } else {
            if (!api.create) return;
            const create = api.create;
            const res = await call(() => create(editedRow, keycloak.token ?? ''), 'Eintrag anlegen');
            if (!res.ok) return;
            const newRow = res.data;

            if (newRow.id) {
                undoStack.push({index, eventType: 'add', item: newRow});
                setEditedItems(prev => {
                    const updated = [...prev];
                    updated[index] = newRow;
                    return updated;
                });

                setItems(prev => [...prev, newRow]);
            }
        }
    };

    const handleDone = async () => {
        setIsEditing(false);
        setEditedItems([]);
    };

    useEffect(() => {
        const handleKeyDown = async (e: KeyboardEvent) => {
            if (isEditing && e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
                if (document.activeElement?.tagName === 'TEXTAREA') {
                    return;
                }
                e.preventDefault();
                await handleAddRow();
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                e.preventDefault();
                await handleUndo();
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
                e.preventDefault();
                await handleRedo();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isEditing, editedItems]);

    const handleUndo = async () => {
        if (!undoStack.isEmpty()) {
            const undoItem = undoStack.pop();
            if (!undoItem) return;
            const {index, eventType, item} = undoItem;
            switch (eventType) {
                case 'delete':
                    await revertDelete(undoItem);
                    redoStack.push({index, eventType: 'add', item});
                    break;
                case 'add':
                    await revertAdd(undoItem);
                    redoStack.push({index, eventType: 'delete', item});
                    break;
                case 'update':
                    redoStack.push({index, eventType: 'update', item: editedItems[index]});
                    await revertUpdate(undoItem);
                    break;
                default:
                    showError('Fehler beim Rückgängigmachen der Aktion');
            }
        }
    };

    const handleRedo = async () => {
        if (!redoStack.isEmpty()) {
            const redoItem = redoStack.pop();
            if (!redoItem) return;
            const {index, eventType, item} = redoItem;
            switch (eventType) {
                case 'delete':
                    await revertDelete(redoItem);
                    undoStack.push({index, eventType: 'add', item});
                    break;
                case 'add':
                    await revertAdd(redoItem);
                    undoStack.push({index, eventType: 'delete', item});
                    break;
                case 'update':
                    undoStack.push({index, eventType: 'update', item: editedItems[index]});
                    await revertUpdate(redoItem);
                    break;
                default:
                    showError('Fehler beim Rückgängigmachen der Aktion');
            }
        }
    };

    const revertDelete = async (revertItem: UndoItem<T>) => {
        if (!api.create) return;
        const create = api.create;
        const {index, item} = revertItem;

        setEditedItems(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 0, item);
            return newEdited;
        });

        if (item.id) {
            const res = await call(() => create(item, keycloak.token ?? ''), 'Wiederherstellen');
            if (res.ok) await loadItems();
        }
    };

    const revertAdd = async (revertItem: UndoItem<T>) => {
        if (!api.delete) return;
        const del = api.delete;
        const {index, item} = revertItem;

        setEditedItems(prev => {
            const newEdited = [...prev];
            newEdited.splice(index, 1);
            return newEdited;
        });
        if (item.id) {
            const res = await call(() => del(item.id!, keycloak.token ?? ''), 'Rückgängig machen');
            if (res.ok) await loadItems();
        }
    };

    const revertUpdate = async (revertItem: UndoItem<T>) => {
        const {index, item} = revertItem;

        setEditedItems(prev => {
            const newEdited = [...prev];
            newEdited[index] = item;
            return newEdited;
        });
        if (item.id) {
            const res = await call(() => api.update(item.id!, item, keycloak.token ?? ''), 'Wiederherstellen');
            if (res.ok) await loadItems();
        }
    };

    const getDisplayValue = (col: ColumnDefinition<T>, item: T): string => {
        if (col.type === 'boolean') {
            return item[col.key] ? 'Ja' : 'Nein';
        }
        if (col.type === 'dropdown' && col.dropdownOptions) {
            const option = col.dropdownOptions.find(opt => String(opt.value) === String(item[col.key]));
            return option?.label ?? String(item[col.key] || '\u00A0');
        }
        return String(item[col.key] || '\u00A0');
    };

    const getFirstEditableColumnIndex = (): number => {
        return columns.findIndex(col => !col.displayOnly);
    };

    const handleRowDragOver = (e: React.DragEvent, index: number) => {
        handleDragOver(e);
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const midY = rect.top + rect.height / 2;
        setDragOverPosition(e.clientY < midY ? 'top' : 'bottom');
        setDragOverIndex(index);
    };

    const handleRowDrop = async (e: React.DragEvent, targetIndex: number) => {
        e.preventDefault();
        if (!draggedItem || !draggable) return;

        const draggedIndex = editedItems.findIndex(item => item.id === draggedItem.id);
        const effectiveTarget = dragOverPosition === 'bottom' ? targetIndex + 1 : targetIndex;
        const adjustedTarget = draggedIndex < effectiveTarget ? effectiveTarget - 1 : effectiveTarget;
        if (draggedIndex === -1 || draggedIndex === adjustedTarget) return;

        const newItems = [...editedItems];
        const [movedItem] = newItems.splice(draggedIndex, 1);
        newItems.splice(adjustedTarget, 0, movedItem);

        const reordered = newItems.map((item, i) => ({
            ...item,
            [draggable.orderKey]: i,
        }));

        setEditedItems(reordered);
        setItems(reordered);
        setDragOverIndex(null);

        const orderedIds = reordered.filter(item => item.id != null).map(item => item.id!);
        await call(() => draggable.onReorder(orderedIds, keycloak.token ?? ''), 'Reihenfolge speichern');
    };

    const handleRowDragEnd = () => {
        handleDragEnd();
        setDragOverIndex(null);
        setDragOverPosition('top');
    };

    return (
            <div className='generic-table-container container'>
                <DataState status={loadStatus} onRetry={loadItems}>
                    <div className='table-control'>
                        <h2>{title}</h2>
                        {isEditing
                                ? <button className='control-button' onClick={handleDone}>Fertig</button>
                                : <button onClick={handleEditClick} className='control-button'>Bearbeiten</button>
                        }
                    </div>

                    <div className='table-section-view'>
                        <div className='table-wrapper'>
                            <table className='table-view'>
                                <colgroup>
                                    {showRowNumbers && <col style={{width: "56px"}}/>}
                                    {draggable && <col style={{width: "40px"}}/>}
                                    {columns.map((col) => (
                                            <col key={String(col.key)}
                                                 style={col.width !== undefined ? {width: `${col.width}%`} : undefined}/>
                                    ))}
                                    {api.delete && <col style={{width: "40px"}}/>}
                                </colgroup>

                                <thead>
                                <tr>
                                    {showRowNumbers && <th>#</th>}
                                    {draggable && <th></th>}
                                    {columns.map(col => <th key={String(col.key)}>{col.header}</th>)}
                                    {api.delete && <th></th>}
                                </tr>
                                </thead>
                                <tbody>
                                {(isEditing ? editedItems : items)
                                        .map((item, originalIndex) => ({item, originalIndex}))
                                        .sort(sortConfig && !isEditing ? (a, b) => sortConfig(a.item, b.item) : undefined)
                                        .map(({item, originalIndex}, displayIndex) => {
                                            const firstEditableIndex = getFirstEditableColumnIndex();
                                            return (
                                                    <tr key={item.id ?? `new-${originalIndex}`}
                                                        draggable={!!draggable && isEditing}
                                                        onDragStart={draggable ? (e) => handleDragStart(e, item as T & {
                                                            id: number | null
                                                        }) : undefined}
                                                        onDragOver={draggable ? (e) => handleRowDragOver(e, originalIndex) : undefined}
                                                        onDrop={draggable ? (e) => handleRowDrop(e, originalIndex) : undefined}
                                                        onDragEnd={draggable ? handleRowDragEnd : undefined}
                                                        className={`${isDragging(item as T & {
                                                            id: number | null
                                                        }) ? 'dragging-row' : ''} ${dragOverIndex === originalIndex && !isDragging(item as T & {
                                                            id: number | null
                                                        }) ? (dragOverPosition === 'top' ? 'drag-over-row-top' : 'drag-over-row-bottom') : ''}`}
                                                    >
                                                        {showRowNumbers && (
                                                                <td className="row-number-cell">
                                                                    {displayIndex + 1}
                                                                </td>
                                                        )}
                                                        {draggable && (
                                                                <td className="drag-handle-cell">
                                                                    {isEditing && (
                                                                            <FontAwesomeIcon icon={faGripLines}
                                                                                             className="drag-handle-icon"/>
                                                                    )}
                                                                </td>
                                                        )}
                                                        {columns.map((col, colIndex) => (
                                                                <td key={String(col.key)}
                                                                    style={col.align ? {textAlign: col.align} : undefined}>
                                                                    {isEditing && !col.displayOnly ? (
                                                                            col.type === 'dropdown' && col.dropdownOptions ? (
                                                                                    <Dropdown
                                                                                            options={col.dropdownOptions}
                                                                                            onChange={e => handleDropdownChange(originalIndex, col.key, e.value)}
                                                                                            value={String(item[col.key] ?? '')}
                                                                                            placeholder={col.placeholder}
                                                                                    />
                                                                            ) : col.type === 'number' ? (
                                                                                    <input
                                                                                            type='number'
                                                                                            min={col.min}
                                                                                            max={col.max}
                                                                                            step="1"
                                                                                            value={String(item[col.key] ?? '')}
                                                                                            placeholder={col.placeholder}
                                                                                            onChange={e => handleNumberChange(originalIndex, col.key, e.target.value, col.min, col.max)}
                                                                                            onBlur={() => handleFieldBlur(originalIndex)}
                                                                                            className='table-edit-input'
                                                                                            // @ts-ignore
                                                                                            ref={colIndex === firstEditableIndex ? el => firstInputRefs.current[originalIndex] = el : undefined}
                                                                                    />
                                                                            ) : col.type === 'boolean' ? (
                                                                                    <input
                                                                                            type='checkbox'
                                                                                            checked={!!item[col.key]}
                                                                                            onChange={async e => handleCheckboxChange(originalIndex, col.key, e.target.checked)}
                                                                                            className='table-edit-input'
                                                                                            // @ts-ignore
                                                                                            ref={colIndex === firstEditableIndex ? el => firstInputRefs.current[originalIndex] = el : undefined}
                                                                                    />
                                                                            ) : (
                                                                                    <TextareaAutosize
                                                                                            value={String(item[col.key] ?? '')}
                                                                                            placeholder={col.placeholder}
                                                                                            onChange={e => handleFieldChange(originalIndex, col.key, e.target.value)}
                                                                                            onBlur={() => handleFieldBlur(originalIndex)}
                                                                                            className='table-edit-input'
                                                                                            // @ts-ignore
                                                                                            ref={colIndex === firstEditableIndex ? el => firstInputRefs.current[originalIndex] = el : undefined}
                                                                                    />
                                                                            )
                                                                    ) : (
                                                                            <p className='text-display'>
                                                                                {getDisplayValue(col, item)}
                                                                            </p>
                                                                    )}
                                                                </td>
                                                        ))}
                                                        {
                                                                api.delete &&
                                                                (<td className='trash-cell'>
                                                                    {isEditing && (
                                                                            <button onClick={() => handleDeleteRow(originalIndex)}>
                                                                                <FontAwesomeIcon icon={faTrash}/>
                                                                            </button>
                                                                    )}
                                                                </td>)
                                                        }
                                                    </tr>
                                            );
                                        })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {isEditing && api.create && (
                            <div className='add-entry'>
                                <button onClick={handleAddRow} className='control-button'>
                                    <FontAwesomeIcon icon={faPlus}/>
                                </button>
                            </div>
                    )}
                </DataState>
            </div>
    );
}