import {full_topic, TopicType} from "@/types/topic";

type TopicCodeMeta = {
    prefix: string,
    hasSuffix: boolean,
    subPrefix: string,
    number: number,
}

const letterOrder: Record<string, number> = {'E': 0, 'S': 1, 'G': 2};

const getTopicCodeMeta = (code: string): TopicCodeMeta => {
    return {
        prefix: code.match(/^([ESG])/i)?.[1]?.toUpperCase() ?? '',
        hasSuffix: code.includes('-'),
        subPrefix: code.match(/-([A-Z])/i)?.[1]?.toUpperCase() ?? '',
        number: Number.parseInt(code.match(/\d+/)?.[0] ?? '0', 10),
    };
};

export const compareTopicCodes = (codeA: string, codeB: string): number => {
    const metaA = getTopicCodeMeta(codeA);
    const metaB = getTopicCodeMeta(codeB);

    const prefixComparison = (letterOrder[metaA.prefix] ?? 3) - (letterOrder[metaB.prefix] ?? 3);
    if (prefixComparison !== 0) return prefixComparison;

    if (metaA.hasSuffix !== metaB.hasSuffix) {
        return metaA.hasSuffix ? 1 : -1;
    }

    if (metaA.hasSuffix && metaB.hasSuffix) {
        const subPrefixComparison = metaA.subPrefix.localeCompare(metaB.subPrefix);
        if (subPrefixComparison !== 0) return subPrefixComparison;
    }

    const numberComparison = metaA.number - metaB.number;
    if (numberComparison !== 0) return numberComparison;

    return codeA.localeCompare(codeB);
};

export const sortTopics = (topics: full_topic[]): full_topic[] => {
    return topics.sort((a, b): number => {
        const typeOrder = {
            [TopicType.VSME_BASE]: 0,
            [TopicType.VSME_EXTRA]: 1,
            [TopicType.VSME_CUSTOM]: 2,
            [TopicType.ESRS]: 3,
        };

        const codeA = a.Topic.code;
        const codeB = b.Topic.code;
        const metaA = getTopicCodeMeta(codeA);
        const metaB = getTopicCodeMeta(codeB);

        if (metaA.prefix !== '' && metaA.prefix === metaB.prefix && metaA.hasSuffix !== metaB.hasSuffix) {
            return compareTopicCodes(codeA, codeB);
        }

        const typeComparison = typeOrder[a.type!] - typeOrder[b.type!];
        if (typeComparison !== 0) return typeComparison;

        if (a.type === TopicType.ESRS) {
            if (metaA.prefix !== '' || metaB.prefix !== '') {
                return compareTopicCodes(codeA, codeB);
            }

            return Number.parseInt(codeA, 10) - Number.parseInt(codeB, 10);
        }

        return compareTopicCodes(codeA, codeB);
    });
};

export const sortTopicCodes = (codes: string[]): string[] => {
    const topics: full_topic[] = codes.map(code => ({
        type: code.match(/^[ESG]\d+$/) ? TopicType.ESRS : TopicType.VSME_BASE,
        Topic: { code }
    } as full_topic));

    const sorted = sortTopics(topics);
    return sorted.map(t => t.Topic.code);
};