type threshold = {
    inside_out_threshold: number;
    outside_in_threshold: number;
    inside_out_threshold_reason: string;
    outside_in_threshold_reason: string;
};

type matrix = {
    name: string,
    code: string,
    financial_impact: number,
    external_impact: number,
}

type filters = {
    governance: boolean;
    social: boolean;
    environment: boolean;
    essential: boolean;
    nonEssential: boolean;
};
