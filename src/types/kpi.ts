type kpi = {
    id: number,
    kpi_code: string,
    category_code: string,
    category: string,
    sub_category: string,
    area: string,
    paragraph: string | null,
    section: string | null,
    description: string,
    data_type: string,
    unit: string | null,
    type: string,
    optional: boolean
}

type mdr = {
    id: number,
    code: string,
    mdr_code: string,
    area: string,
    category: string,
    sub_category: string,
    paragraph: string | null,
    section: string | null,
    description: string,
    data_type: string,
    type: string | null,
    optional: boolean,
    if_strategies: boolean,
    reference: string
}

type ar = {
    id: number,
    code: string,
    text: string,
    link: string
}


type baseKPI = {
    KPI: kpi,
    KPIRating: KPI_rating | null
}

type chosenKPI = {
    KPI: kpi,
    FullTopic: full_topic,
    KPIRating: KPI_rating | null
}

type KPI_rating = {
    id: number | null,
    kpi_id: number,
    answer: string
}

type mdr_ar = {
    id: number,
    code: string,
    text: string,
    link: string
}