import {TopicType} from "@/types/topic";
import {threshold} from "@/types/matrix";

export const classifyStatus = (x: number, y: number, topicLevel: TopicType, threshold: threshold) => {
    if (topicLevel !== TopicType.ESRS) return "wesentlich";
    return y >= threshold.inside_out_threshold || x >= threshold.outside_in_threshold
        ? "wesentlich"
        : "unwesentlich";
};
