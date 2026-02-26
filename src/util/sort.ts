import {full_topic, TopicType} from "@/types/topic";

export const sortTopics = (topics: full_topic[]) => {
    return topics.sort((a, b) => {
        const typeOrder = {
            [TopicType.VSME_BASE]: 0,
            [TopicType.VSME_EXTRA]: 1,
            [TopicType.VSME_CUSTOM]: 2,
            [TopicType.ESRS]: 3,
        };

        const typeComparison = typeOrder[a.type!] - typeOrder[b.type!];
        if (typeComparison !== 0) return typeComparison;

        const codeA = a.Topic.code;
        const codeB = b.Topic.code;

        if (a.type === TopicType.ESRS) {
            return parseInt(codeA) - parseInt(codeB);
        }

        const letterMatchA = codeA.match(/^([ESG])/);
        const letterMatchB = codeB.match(/^([ESG])/);

        const letterA = letterMatchA?.[1] || '';
        const letterB = letterMatchB?.[1] || '';

        const letterOrder: Record<string, number> = {'E': 0, 'S': 1, 'G': 2};

        if (letterA && letterB) {
            const letterComparison = letterOrder[letterA] - letterOrder[letterB];
            if (letterComparison !== 0) return letterComparison;
        }

        const subLetterA = codeA.match(/-([A-Z])/)?.[1] || '';
        const subLetterB = codeB.match(/-([A-Z])/)?.[1] || '';

        const subLetterComparison = subLetterA.localeCompare(subLetterB);
        if (subLetterComparison !== 0) return subLetterComparison;

        const numberA = parseInt(codeA.match(/\d+/)?.[0] || '0');
        const numberB = parseInt(codeB.match(/\d+/)?.[0] || '0');

        return numberA - numberB;
    });
};

export const sortTopicCodes = (codes: string[]) => {
    const topics: full_topic[] = codes.map(code => ({
        type: code.match(/^[ESG]\d+$/) ? TopicType.ESRS : TopicType.VSME_BASE,
        Topic: { code }
    } as full_topic));

    const sorted = sortTopics(topics);
    return sorted.map(t => t.Topic.code);
};