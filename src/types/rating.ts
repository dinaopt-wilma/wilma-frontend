type rating = {
    id?: number;
    iro_id?: number;

    is_risk?: boolean;
    financial_impact?: number;
    financial_probability?: number;

    is_positive?: boolean;
    is_reality?: boolean;

    impact_probability?: number;
    impact_extent?: number;
    impact_scope?: number;

    impact_severity?: number;
    impact_immutability?: number;

    timing?: string[];

    comment?: string;
    chain?: string;
};