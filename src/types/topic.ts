export type topic = {
    id: number | null,
    code: string,
    name: string
}

export type sub_topic = {
    id: number,
    topic_id: number,
    name: string
}

export type sub_sub_topic = {
    id: number,
    sub_topic_id: number,
    name: string
}

export type full_topic = {
    id: number,
    Topic: topic,
    SubTopic: sub_topic,
    SubSubTopic: sub_sub_topic | null,
    status: number | null,
    comment: string | null,
    supply_chain: string | null,
    type: TopicType | null
}

export type chosen_type = {
    id: number,
    type: TopicType | null,
}

export enum TopicType {
    "ESRS" = "ESRS",
    "VSME_BASE" = "VSME_BASE",
    "VSME_EXTRA" = "VSME_EXTRA",
    "VSME_CUSTOM" = "VSME_CUSTOM",
}