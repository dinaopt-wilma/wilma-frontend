import React, {useMemo, useState} from "react";
import "./SummaryDashboard.css";
import {TopicItem} from "@/types/topic_details";
import TopicDetailModal from "@/components/SummaryDashboard/TopicDetailModal/TopicDetailModal";
import "@/components/MatrixDetailList/MatrixDetailList.css";

export interface TopicSummary {
    code: string;
    name: string;
    chancesCount: number;
    risksCount: number;
    impactsCount: number;
    isMaterial: boolean;
    items: TopicItem[];
}

export default function SummaryDashboard({data}: { data: TopicItem[] }) {
    const [selectedTopic, setSelectedTopic] = useState<TopicSummary | null>(null);

    const topicSummaries = useMemo(() => {
        const summaryMap: Record<string, TopicSummary> = {};

        data.forEach((item) => {
            const match = item.esrs_code.match(/^([ESG][A-Z-]*\d+)/);
            const code = match ? match[0] : "Other";

            if (!summaryMap[code]) {
                const parts = item.topic_name.split(" - ");
                const name = parts.length > 1 ? parts[0] : item.topic_name;

                summaryMap[code] = {
                    code,
                    name,
                    chancesCount: 0,
                    risksCount: 0,
                    impactsCount: 0,
                    isMaterial: item.is_material,
                    items: [],
                };
            }

            summaryMap[code].items.push(item);

            item.iros.forEach((iro) => {
                if (iro.iro_type === "Chance") summaryMap[code].chancesCount++;
                if (iro.iro_type === "Risiko") summaryMap[code].risksCount++;
                if (iro.iro_type === "Auswirkung") summaryMap[code].impactsCount++;
            });
        });

        return Object.values(summaryMap).sort((a, b) => {
            const codeA = a.code;
            const codeB = b.code;

            const letterMatchA = codeA.match(/^([ESG])/);
            const letterMatchB = codeB.match(/^([ESG])/);

            const letterA = letterMatchA?.[1] || '';
            const letterB = letterMatchB?.[1] || '';

            const letterOrder: Record<string, number> = {'E': 0, 'S': 1, 'G': 2};

            if (letterA && letterB) {
                const letterComparison = letterOrder[letterA] - letterOrder[letterB];
                if (letterComparison !== 0) return letterComparison;
            }

            const subLetterA = codeA.match(/-([A-Z]+)/)?.[1] || '';
            const subLetterB = codeB.match(/-([A-Z]+)/)?.[1] || '';

            const subLetterComparison = subLetterA.localeCompare(subLetterB);
            if (subLetterComparison !== 0) return subLetterComparison;

            const numberA = parseInt(codeA.match(/\d+/)?.[0] || '0');
            const numberB = parseInt(codeB.match(/\d+/)?.[0] || '0');

            return numberA - numberB;
        });
    }, [data]);

    const getCategoryLabel = (code: string) => {
        if (code.startsWith("E")) return "Environment";
        if (code.startsWith("S")) return "Social";
        if (code.startsWith("G")) return "Governance";
        return "Other";
    };

    return (
            <div className="summary-dashboard">
                <div className="dashboard-grid">
                    {topicSummaries.map((summary) => (
                            <div
                                    key={summary.code}
                                    className={`topic-card ${summary.isMaterial ? "material" : "non-material"}`}
                                    onClick={() => setSelectedTopic(summary)}
                            >
                                <div className="card-header">
                                    <div className="card-category">{getCategoryLabel(summary.code)}</div>
                                    <div className={`card-badge ${summary.isMaterial ? "material" : "non-material"}`}>
                                        {summary.isMaterial ? "Wesentlich" : "Nicht wesentlich"}
                                    </div>
                                </div>

                                <div className="card-title">{summary.code} {summary.name}</div>

                                <div className="card-stats">
                                    <div className="stat-item">
                                        <span className="stat-value">{summary.chancesCount}</span>
                                        <span className="stat-label">{summary.chancesCount === 1 ? "Chance" : "Chancen"}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-value">{summary.risksCount}</span>
                                        <span className="stat-label">{summary.risksCount === 1 ? "Risiko" : "Risiken"}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-value">{summary.impactsCount}</span>
                                        <span className="stat-label">{summary.impactsCount === 1 ? "Auswirkung" : "Auswirkungen"}</span>
                                    </div>
                                </div>

                                <button className="view-details-btn">Details anzeigen</button>
                            </div>
                    ))}
                </div>

                {selectedTopic && (
                        <TopicDetailModal
                                topic={selectedTopic}
                                onClose={() => setSelectedTopic(null)}
                        />
                )}
            </div>
    );
}
