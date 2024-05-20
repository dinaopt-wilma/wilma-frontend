type topic = {
    id: number,
    code: string,
    name: string
}

type sub_topic = {
    id: number,
    topic_id: number,
    name: string,
    status: null | number
}

type sub_sub_topic = {
    id: number,
    sub_topic_id: number,
    name: string,
    status: null | number
}

type full_topic = {
    id: number,
    Topic: topic,
    SubTopic: sub_topic,
    SubSubTopic: sub_sub_topic | null
}