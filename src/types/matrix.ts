import {full_topic, sub_sub_topic, sub_topic, topic} from "@/types/topic";

export type threshold = {
    inside_out_threshold: number;
    outside_in_threshold: number;
    inside_out_threshold_reason: string;
    outside_in_threshold_reason: string;
    remark: string;
    is_enabled?: boolean;
};

export type matrixRow = {
    full_topic: full_topic;
    topic: topic;
    sub_topic: sub_topic;
    sub_sub_topic: sub_sub_topic | null;
    iro: iro;
    rating: rating;
}
