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
import NavButtons from "@/components/NavButtons/NavButtons";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {faCheck} from "@fortawesome/free-solid-svg-icons/faCheck";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {helpMessages} from "@/components/Rating/HelpMessages";

const IRO_TYPES_ORDER = ["Chance", "Risiko", "Auswirkung"] as const;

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
    const [iros, setIros] = useState<JoinedIro[]>([]);
    const [selectedIro, setSelectedIro] = useState<JoinedIro | null>(null);
    const [ratings, setRatings] = useState<rating[]>([]);
    const [topics, setTopics] = useState<full_topic[]>([]);
    const [area, setArea] = useState<Area>("E");

    const currentIros = useMemo(
            () => iros.filter(iro => iro.topic?.Topic.code.startsWith(area)),
            [iros, area]
    );

    const currentTopics = useMemo(
            () => topics.filter(topic => topic.Topic.code.startsWith(area)),
            [topics, area]
    );

    const token = keycloak.token ?? '';

    useEffect(() => {
        const initState = async () => {
            const [fetchedIros, fetchedTopics, fetchedRatings] = await Promise.all([
                getIROs(token),
                getChosenTopics(token),
                getRatings(token)
            ]);

            const joined = fetchedIros.map(iro => ({
                iro,
                topic: fetchedTopics.find(topic => iro.fulltopic_id === topic.id)!
            }));

            setIros(joined);
            setTopics(fetchedTopics);
            setRatings(fetchedRatings);
        };

        initState();
    }, []);

    useEffect(() => {
        setSelectedIro(currentIros[0] || null);
    }, [currentIros]);

    useEffect(() => {
        const updateProgress = async () => {
            const progress = await getProgress("rating", token);
            setCurrentProgress(progress.current);
            setTotalProgress(progress.total);
        };

        updateProgress();
    }, [ratings]);

    const updateRating = async (rating: rating) => {
        if (rating.id == null) {
            const newRating = await postRating(rating, token);
            setRatings(prev => [...prev, newRating]);
        } else {
            await putRating(rating, token);
            setRatings(prev => prev.map(r => (r.id === rating.id ? rating : r)));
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
                            rating.impact_severity != null &&
                            rating.impact_immutability != null;
                } else {
                    return hasBaseFields &&
                            rating.impact_severity != null &&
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
        return IRO_TYPES_ORDER.reduce((grouped, type) => {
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

        return IRO_TYPES_ORDER.map(type => (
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
            <div className={"flex flex-col items-center pt-5 h-[85vh] overflow-hidden"}>
                <div className={"flex items-center justify-between"}>
                    <AreaHeader area={area} setArea={setArea}/>
                    <div className={"absolute right-20"}>
                        <ProgressBar current={currentProgress} total={totalProgress}/>
                    </div>
                </div>

                <div className={"flex flex-row w-full h-[80%]"}>
                    <div className={"iro-sidebar"}>
                        <ul>
                            {currentTopics.map(topic => {
                                const curTopic = topic.SubSubTopic ?? topic.SubTopic;
                                const isComplete = allIrosRated(topic);

                                return (
                                        <div
                                                className={"p-5"}
                                                key={topic.id}
                                                title={topic.comment ?? undefined}
                                        >
                                            <div style={{
                                                ...(allIrosRated(topic) ? {"color": "var(--wilma-green)"} : {}),
                                                padding: "5px",
                                                borderRadius: "5px"
                                            }}
                                            >
                                                <b>({topic.Topic.code}) {topic.Topic.name}</b>
                                                {curTopic && `: ${curTopic.name}`}
                                                {isComplete && <FontAwesomeIcon icon={faCheck} className="ml-2"/>}
                                            </div>
                                            {renderIroList(topic)}
                                        </div>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="h-full grow">
                        {currentIros.length === 0 ? (
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    Keine Themen.
                                </div>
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

                    <div className="grow h-full overflow-auto">
                        {currentIros.length > 0 && (
                                <div className="flex flex-col items-center text-center mt-20">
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
                                                <div key={key} className="flex flex-row items-center">
                                                    <Help message={message}/>
                                                    {key}
                                                </div>
                                        ))}
                                    </div>
                                </div>
                        )}
                    </div>

                    <div className="absolute bottom-4 w-full flex justify-center">
                        <NavButtons prevUrl="/iros" nextUrl="/matrix"/>
                    </div>
                </div>
            </div>
    );
};