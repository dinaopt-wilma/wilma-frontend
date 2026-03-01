export type ExternalChance = {
    id?: number;
    externalChance: string;
    weight?: Weight;
}

export type ExternalRisk = {
    id?: number;
    externalRisk: string;
    weight?: Weight;
}

export enum Weight {
    very_low = 1,
    low = 2,
    medium = 3,
    high = 4,
    very_high = 5
}