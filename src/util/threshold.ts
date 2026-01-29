import {threshold} from "@/types/matrix";

export function getEmptyThreshold (): threshold {
    return {
        inside_out_threshold: 0,
        outside_in_threshold: 0,
        inside_out_threshold_reason: "",
        outside_in_threshold_reason: "",
        remark: "",
    }
}