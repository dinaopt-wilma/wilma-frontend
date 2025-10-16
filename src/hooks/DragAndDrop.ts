import React, {useState} from 'react';

interface UseDragAndDropProps<T> {
    onItemUpdate: (item: T) => Promise<void>;
    getItemType: (item: T) => string;
}

export function useDragAndDrop<T extends { id: number | null }>({
                                                                    onItemUpdate,
                                                                    getItemType
                                                                }: UseDragAndDropProps<T>) {
    const [draggedItem, setDraggedItem] = useState<T | null>(null);

    const handleDragStart = (e: React.DragEvent, item: T) => {
        setDraggedItem(item);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = async (e: React.DragEvent, targetType: string) => {
        e.preventDefault();

        if (draggedItem && getItemType(draggedItem) !== targetType) {
            await onItemUpdate(draggedItem);
        }

        setDraggedItem(null);
    };

    const handleDragEnd = () => {
        setDraggedItem(null);
    };

    const isDragging = (item: T) => draggedItem?.id === item.id;

    const isDropTarget = (type: string) =>
        draggedItem !== null && getItemType(draggedItem) !== type;

    return {
        draggedItem,
        handleDragStart,
        handleDragOver,
        handleDrop,
        handleDragEnd,
        isDragging,
        isDropTarget
    };
}