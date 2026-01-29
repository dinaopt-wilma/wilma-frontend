export const calculateFinancialImpact = (ratings: any[]): number => {
    const financialRatings = ratings.filter(r =>
        r.type === 'Chance' || r.type === 'Risiko'
    );

    if (financialRatings.length === 0) return 0;

    const impacts = financialRatings.map(rating =>
        ((rating.financial_impact ?? 0) * (rating.financial_probability ?? 0)) / 100
    );

    return Math.max(...impacts);
};

export const calculateExternalImpact = (ratings: any[]): number => {
    const impactRatings = ratings.filter(r => r.type === 'Auswirkung');

    if (impactRatings.length === 0) return 0;

    const impacts = impactRatings.map(rating => {
        const probability = rating.is_reality ? 1.0 : (rating.impact_probability ?? 100) / 100.0;

        const severity = rating.impact_severity !== undefined && rating.impact_severity !== null
            ? ((rating.impact_extent ?? 0) + (rating.impact_scope ?? 0) + (rating.impact_severity ?? 0)) / 3
            : ((rating.impact_extent ?? 0) + (rating.impact_scope ?? 0)) / 2;

        return probability * severity;
    });

    return impacts.reduce((sum, val) => sum + val, 0) / impacts.length;
};
