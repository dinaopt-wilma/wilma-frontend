export function formatCurrency(value: number | null | undefined): string {
    if (value === null || value === undefined || value === 0) return '';
    return value.toLocaleString('de-DE', {
        style: 'currency',
        currency: 'EUR'
    });
}

