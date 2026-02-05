"use client";
import React, {useEffect, useMemo, useState} from "react";
import {getMatrixValues, getThreshold} from "@/api/matrix";
import {keycloak} from "@/auth/keycloak";
import {matrixRow, threshold} from "@/types/matrix";
import SummaryDashboard from "@/components/SummaryDashboard/SummaryDashboard";
import {TopicItem} from "@/types/topic_details";
import {groupByTopic} from "@/util/group";
import {prepareTopicItems} from "@/util/materiality";
import {useTopicContext} from "@/providers/TopicContextProvider";

export default function Summary() {
    const [rawData, setRawData] = useState<matrixRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [threshold, setThreshold] = useState<threshold | null>(null);
    const {topicLevel} = useTopicContext();

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const token = keycloak.token ?? "";
                const [matrixValues, thresholdValues] = await Promise.all([
                    getMatrixValues(token),
                    getThreshold(token)
                ]);

                setRawData(matrixValues);
                setThreshold(thresholdValues);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("Fehler beim Laden der Daten");
            }
        };

        fetchAllData().then(() => setLoading(false));
    }, []);

    const dashboardData = useMemo<TopicItem[]>(() => {
        return prepareTopicItems(groupByTopic(rawData), topicLevel!, threshold!);
    }, [rawData]);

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