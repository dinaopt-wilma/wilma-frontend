type topic = {
    id: number | null,
    code: string,
    name: string
}

type sub_topic = {
    id: number,
    topic_id: number,
    name: string
}

type sub_sub_topic = {
    id: number,
    sub_topic_id: number,
    name: string
}

type full_topic = {
    id: number,
    Topic: topic,
    SubTopic: sub_topic,
    SubSubTopic: sub_sub_topic | null
    status: number | null,
    comment: string | null,
    supply_chain: string | null
}