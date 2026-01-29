"use client";
import React, {useEffect, useMemo, useState} from "react";
import {getMatrixValues, getThreshold} from "@/api/matrix";
import {keycloak} from "@/auth/keycloak";
import {matrixRow, threshold} from "@/types/matrix";
import SummaryDashboard from "@/components/SummaryDashboard/SummaryDashboard";
import {TopicItem} from "@/types/topic_details";
import {calculateExternalImpact, calculateFinancialImpact} from "@/util/impacts";
import {groupByTopic, GroupedTopic} from "@/util/group";
import {classifyStatus} from "@/util/classify_materiality";
import {TopicType} from "@/types/topic";
import {getChosenType} from "@/api/topics";

export default function Summary() {
    const [rawData, setRawData] = useState<matrixRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [threshold, setThreshold] = useState<threshold | null>(null);
    const [topicLevel, setTopicLevel] = useState<TopicType | null>(null);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const token = keycloak.token ?? "";
                const [matrixValues, thresholdValues, level] = await Promise.all([
                    getMatrixValues(token),
                    getThreshold(token),
                    getChosenType(token)
                ]);

                setRawData(matrixValues);
                setThreshold(thresholdValues);
                setTopicLevel(level.type);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("Fehler beim Laden der Daten");
            }
        };

        fetchAllData().then(() => setLoading(false));
    }, []);



    const groupedByTopic = useMemo<GroupedTopic[]>(() => {
        return groupByTopic(rawData);
    }, [rawData]);

    const dashboardData = useMemo<TopicItem[]>(() => {
        return groupedByTopic.map(({topic, type, ratings}) => {
            const financialImpact = calculateFinancialImpact(ratings);
            const externalImpact = calculateExternalImpact(ratings);

            return {
                id: topic.id!,
                esrs_code: topic.code,
                type: type,
                topic_name: topic.name,
                outside_in: financialImpact,
                inside_out: externalImpact,
                is_material: classifyStatus(financialImpact, externalImpact, topicLevel!, threshold!) === "wesentlich",
                remarks: "",
                iros: ratings.map((r: any) => ({
                    iro_name: r.text || 'Unnamed IRO',
                    iro_type: r.type,
                    rating: {
                        id: r.id,
                        financial_impact: r.financial_impact,
                        financial_probability: r.financial_probability,
                        impact_extent: r.impact_extent,
                        impact_scope: r.impact_scope,
                        impact_severity: r.impact_severity,
                        impact_probability: r.impact_probability,
                        impact_immutability: r.impact_immutability,
                        is_reality: r.is_reality,
                        is_positive: r.is_positive,
                        comment: r.comment
                    }
                }))
            };
        });
    }, [groupedByTopic, calculateFinancialImpact, calculateExternalImpact]);

    if (loading) {
        return (
                <div>
                    Lade Daten...
                </div>
        );
    }

    if (error) {
        return (
                <div>
                    {error}
                </div>
        );
    }

    return <SummaryDashboard data={dashboardData}/>;
}