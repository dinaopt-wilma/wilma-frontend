import {TopicType} from "@/types/topic";

export interface IRORating {
    iro_name: string;
    iro_type: string;
    rating: rating;
}

export interface TopicItem {
    id: number;
    esrs_code: string;
    type: TopicType;
    topic_name: string;
    full_topic: any | undefined;
    outside_in: number;
    inside_out: number;
    is_material: boolean;
    remarks: string;
    iros: IRORating[];
}