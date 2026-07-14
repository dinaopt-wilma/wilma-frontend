import React, {useEffect, useMemo, useState} from "react";
import {getIROs} from "@/api/iros";
import {getRatings, postRating, putRating} from "@/api/ratings";
import AreaHeader, {Area} from "@/components/AreaHeader/AreaHeader";
import {getChosenTopics} from "@/api/topics";
import "@/components/IROs/IROView/IROView.css";
import {RatingField} from "@/components/Rating/RatingField/RatingField";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import {Help} from "@/components/Help/Help";
import {faCheck} from "@fortawesome/free-solid-svg-icons/faCheck";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {helpMessages} from "@/components/Rating/HelpMessages";
import {TYPES_ORDER} from "@/constants/order";
import "./Rating.css";
import {full_topic} from "@/types/topic";
import {sortTopics} from "@/util/sort";
import Empty from "@/components/Empty/Empty";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {useApiCall} from "@/hooks/useApiCall";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

type JoinedIro = {
    iro: iro;
    topic: full_topic;
};

interface RatingProps {
    currentProgress: number;
    setCurrentProgress: (value: number) => void;
    totalProgress: number;
    setTotalProgress: (value: number) => void;
}

export const Rating = ({currentProgress, setCurrentProgress, totalProgress, setTotalProgress}: RatingProps) => {
    const [selectedIro, setSelectedIro] = useState<JoinedIro | null>(null);
    const [area, setArea] = useState<Area>("E");

    const token = keycloak.token ?? '';
    const call = useApiCall();

    const {status, data, setData, reload} = useAsyncData(async () => {
        const [irosRes, topicsRes, ratingsRes] = await Promise.all([
            getIROs(token),
            getChosenTopics(token),
            getRatings(token)
        ]);

        if (!irosRes.ok) return irosRes;
        if (!topicsRes.ok) return topicsRes;
        if (!ratingsRes.ok) return ratingsRes;

        const fetchedTopics = sortTopics(topicsRes.data);
        const joined = irosRes.data.map(iro => ({
            iro,
            topic: fetchedTopics.find(topic => iro.fulltopic_id === topic.id)!
        }));

        return {ok: true as const, data: {iros: joined, topics: fetchedTopics, ratings: ratingsRes.data}};
    });

    const currentIros = useMemo(
            () => (data?.iros ?? []).filter(iro => iro.topic?.Topic.code.startsWith(area)),
            [data?.iros, area]
    );

    const currentTopics = useMemo(
            () => (data?.topics ?? []).filter(topic => topic.Topic.code.startsWith(area)),
            [data?.topics, area]
    );

    useEffect(() => {
        setSelectedIro(currentIros[0] || null);
    }, [currentIros]);

    useEffect(() => {
        const updateProgress = async () => {
            const res = await call(() => getProgress("rating", token), 'Fortschritt laden');
            if (!res.ok) return;
            setCurrentProgress(res.data.current);
            setTotalProgress(res.data.total);
        };

        updateProgress();
    }, [data, call]);

    if (status !== 'ready' || !data) {
        return <DataState status={status} onRetry={reload}>{null}</DataState>;
    }

    const {ratings} = data;

    const updateRating = async (rating: rating) => {
        if (rating.id == null) {
            const res = await call(() => postRating(rating, token), 'Bewertung speichern');
            if (!res.ok) return;
            setData(prev => prev ? {...prev, ratings: [...prev.ratings, res.data]} : prev);
        } else {
            const res = await call(() => putRating(rating, token), 'Bewertung speichern');
            if (!res.ok) return;
            setData(prev => prev ? {...prev, ratings: prev.ratings.map(r => (r.id === rating.id ? rating : r))} : prev);
        }
    };

    const isIroRated = (iro: JoinedIro): boolean => {
        const rating = ratings.find(r => r.iro_id === iro.iro.id);
        if (!rating) return false;

        const {type} = iro.iro;
        const {is_positive, is_reality} = rating;

        switch (type) {
            case "Chance":
            case "Risiko":
                return rating.financial_impact != null && rating.financial_probability != null;
            case "Auswirkung":
                const hasBaseFields = rating.impact_extent != null && rating.impact_scope != null;
                if (is_positive && is_reality) {
                    return hasBaseFields;
                } else if (is_positive && !is_reality) {
                    return hasBaseFields && rating.impact_probability != null;
                } else if (!is_positive && is_reality) {
                    return hasBaseFields &&
                            rating.impact_immutability != null;
                } else {
                    return hasBaseFields &&
                            rating.impact_immutability != null &&
                            rating.impact_probability != null;
                }
            default:
                return false;
        }
    };

    const allIrosRated = (topic: full_topic): boolean => {
        const topicIros = currentIros.filter(iro => iro.topic === topic);
        return topicIros.length > 0 && topicIros.every(isIroRated);
    };

    const sortJoinedIros = (iroList: JoinedIro[]) => {
        return TYPES_ORDER.reduce((grouped, type) => {
            grouped[type] = iroList
                    .filter(iro => iro.iro.type === type)
                    .sort((a, b) => a.iro.text.localeCompare(b.iro.text));
            return grouped;
        }, {} as Record<string, JoinedIro[]>);
    };

    const renderIroList = (topic: full_topic) => {
        const topicIros = currentIros.filter(iro => iro.topic === topic);

        if (topicIros.length === 0) {
            return <div className="text-center p-5">Keine IROs.</div>;
        }

        const groupedIros = sortJoinedIros(topicIros);

        return TYPES_ORDER.map(type => (
                <div key={type} className="mb-4">
                    {groupedIros[type].length > 0 && (
                            <div className="ml-10">
                                <div>{type}:</div>
                                <ul className="list-disc list-inside">
                                    {groupedIros[type].map(iro => (
                                            <li
                                                    key={iro.iro.id}
                                                    onClick={() => setSelectedIro(iro)}
                                                    className="p-2 ml-4 cursor-pointer"
                                                    style={{
                                                        fontWeight: selectedIro === iro ? "bold" : "normal",
                                                        opacity: selectedIro === iro ? 1 : 0.6,
                                                        color: isIroRated(iro) ? "var(--wilma-green)" : "inherit",
                                                        padding: "5px",
                                                        borderRadius: "5px"
                                                    }}
                                            >
                                                {iro.iro.text}
                                            </li>
                                    ))}
                                </ul>
                            </div>
                    )}
                </div>
        ));
    };

    return (
            <div className={"rating-wrapper"}>
                <div className={"rating-header-wrapper"}>
                    <AreaHeader area={area} setArea={setArea}/>
                </div>

                <div className={"rating-content"}>
                    <div className={"iro-rating-sidebar"}>
                        <ul>
                            {currentTopics.map(topic => {
                                const curTopic = topic.SubSubTopic ?? topic.SubTopic;
                                const isComplete = allIrosRated(topic);

                                return (
                                        <div
                                                className={"p-5"}
                                                key={topic.id}
                                                title={topic.comment ?? undefined}
                                                style={{
                                                    ...(allIrosRated(topic) ? {"color": "var(--wilma-green)"} : {}),
                                                }}
                                        >
                                            <div style={{
                                                padding: "5px",
                                                borderRadius: "5px"
                                            }}
                                            >
                                                <b>({topic.Topic.code}) {topic.Topic.name}</b>
                                                {curTopic && `: ${curTopic.name}`}
                                            </div>
                                            {renderIroList(topic)}
                                            <div className={"w-full flex justify-end"}>
                                                {isComplete && <FontAwesomeIcon icon={faCheck} className="ml-2"/>}
                                            </div>
                                        </div>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="rating-field-wrapper">
                        {currentIros.length === 0 ? (
                                <Empty text={"Keine IROs hinzugefügt."}/>
                        ) : (
                                selectedIro && (
                                        <RatingField
                                                iro={selectedIro.iro}
                                                rating={ratings.find(r => selectedIro.iro.id === r.iro_id)}
                                                updateRating={updateRating}
                                        />
                                )
                        )}
                    </div>

                    <div className="rating-legend-wrapper">
                        <div className={"flex items-center"}>
                            <ProgressBar current={currentProgress} total={totalProgress}/>
                        </div>
                        <div className="rating-legend">
                            <b>Die Bewertungen entsprechen:</b>
                            <div className="text-start mt-2">
                                1 - sehr gering,<br/>
                                2 - gering,<br/>
                                3 - mittel,<br/>
                                4 - hoch,<br/>
                                5 - sehr hoch
                            </div>
                            <b className="pt-12">Legende:</b>
                            <div className="flex flex-col mt-2">
                                {Object.entries(helpMessages).map(([key, message]) => (
                                        <div key={key} className="rating-help-wrapper">
                                            <Help message={message}/>
                                            {key}
                                        </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    );
};
