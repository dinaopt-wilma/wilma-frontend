import {Weight} from "@/types/preparation/environmentAnalysis";

export type InternalStrength = {
    id?: number;
    internalStrength: string;
    weight?: Weight;
}

export type InternalWeakness = {
    id?: number;
    internalWeakness: string;
    weight?: Weight;
}