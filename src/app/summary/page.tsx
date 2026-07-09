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
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

export default function Summary() {
    const [rawData, setRawData] = useState<matrixRow[]>([]);
    const [threshold, setThreshold] = useState<threshold | null>(null);
    const {topicLevel} = useTopicContext();

    const {status, data, reload} = useAsyncData(async () => {
        const token = keycloak.token ?? "";
        const [matrixRes, thresholdRes] = await Promise.all([
            getMatrixValues(token),
            getThreshold(token)
        ]);

        if (!matrixRes.ok) return matrixRes;
        if (!thresholdRes.ok) return thresholdRes;

        return {ok: true as const, data: {rawData: matrixRes.data, threshold: thresholdRes.data}};
    });

    useEffect(() => {
        if (data) {
            setRawData(data.rawData);
            setThreshold(data.threshold);
        }
    }, [data]);

    const dashboardData = useMemo<TopicItem[]>(() => {
        if (!threshold) return [];
        return prepareTopicItems(groupByTopic(rawData), topicLevel!, threshold);
    }, [rawData]);

    if (status !== 'ready' || !data) {
        return <DataState status={status} onRetry={reload}>{null}</DataState>;
    }

    return <SummaryDashboard data={dashboardData}/>;
}
