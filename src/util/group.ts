import {TopicType} from "@/types/topic";

export interface GroupedTopic {
    topic: any;
    type: TopicType;
    ratings: any[];
}

export const groupByTopic = (rawData: any[], bySubs: boolean = false): GroupedTopic[] => {
    const topicMap = new Map<number, GroupedTopic>();

    rawData.forEach(row => {
        const topicId = bySubs ? row.full_topic.id : row.topic.id;
        if (!topicId) return;

        if (!topicMap.has(topicId)) {
            topicMap.set(topicId, {
                topic: bySubs ? row : row.topic,
                type: row.full_topic.type!,
                ratings: []
            });
        }

        topicMap.get(topicId)!.ratings.push({
            ...row.rating,
            ...row.iro,
        } as any);
    });

    return Array.from(topicMap.values());
};
