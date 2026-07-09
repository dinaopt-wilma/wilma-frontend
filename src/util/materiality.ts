import {TopicType} from "@/types/topic";
import {threshold} from "@/types/matrix";
import {GroupedTopic} from "@/util/group";
import {calculateExternalImpact, calculateFinancialImpact} from "@/util/impacts";

export const classifyStatus = (x: number, y: number, topicLevel: TopicType, threshold: threshold) => {
    const isThresholdActive = topicLevel === TopicType.ESRS || !!threshold.is_enabled;

    if (!isThresholdActive) return "wesentlich";

    return y >= threshold.inside_out_threshold || x >= threshold.outside_in_threshold
        ? "wesentlich"
        : "unwesentlich";
};

export const prepareTopicItems = (topics: GroupedTopic[], topicLevel: TopicType, threshold: threshold, bySubs: boolean = false) => {
    return topics.map(({topic, type, ratings}) => {
        const financialImpact = calculateFinancialImpact(ratings);
        const externalImpact = calculateExternalImpact(ratings);

        const name = bySubs ? (topic.sub_sub_topic && topic.sub_sub_topic.name || topic.sub_topic && topic.sub_topic.name || topic.topic.name) : topic.name;

        return {
            id: bySubs ? topic.full_topic.id : topic.id,
            esrs_code: bySubs ? topic.topic.code : topic.code,
            type: type,
            topic_name: name,
            full_topic: bySubs ? topic : undefined,
            outside_in: financialImpact,
            inside_out: externalImpact,
            is_material: classifyStatus(financialImpact, externalImpact, topicLevel, threshold) === "wesentlich",
            remarks: "",
            iros: ratings.map((r: any) => ({
                iro_name: r.text,
                iro_type: r.type,
                rating: {
                    id: r.id,
                    financial_impact: r.financial_impact,
                    financial_probability: r.financial_probability,
                    impact_extent: r.impact_extent,
                    impact_scope: r.impact_scope,
                    impact_probability: r.impact_probability,
                    impact_immutability: r.impact_immutability,
                    is_reality: r.is_reality,
                    is_positive: r.is_positive,
                    comment: r.comment
                }
            }))
        };
    });
}
