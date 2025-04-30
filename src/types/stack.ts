export class Stack<T> {
    private items: T[] = [];

    push(item: T) {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    getItems(): T[] {
        return [...this.items];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    clear(): void {
        this.items = [];
    }
}


export type UndoItem<T> = {
    index: number;
    eventType: 'add' | 'delete' | 'update';
    item: T;
};