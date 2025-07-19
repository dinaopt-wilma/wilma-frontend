'use client'

import React, {useEffect, useState} from "react";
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

const helpMessages = {
    "Ausmaß": "Ausmaß, d. h. wie schwerwiegend die Auswirkungen sind oder wie nützlich positive Auswirkungen für" +
            " Mensch oder Umwelt sind.",
    "Auswirkungswesentlichkeit": "Ein Nachhaltigkeitsaspekt ist hinsichtlich der Auswirkungen wesentlich, wenn er sich " +
            "auf die kurz-, mittel- und langfristigen wesentlichen tatsächlichen oder potenziellen, positiven oder " +
            "negativen Auswirkungen des Unternehmens auf Menschen oder die Umwelt bezieht. Ein wesentlicher " +
            "Nachhaltigkeitsaspekt aus der Wirkungsperspektive umfasst Auswirkungen im Zusammenhang mit der eigenen " +
            "Geschäftstätigkeit und der vor- und nachgelagerten Wertschöpfungskette des Unternehmens, auch durch seine " +
            "Produkte und Dienstleistungen sowie durch seine Geschäftsbeziehungen.",
    "Eintrittswahrscheinlichkeit": "Die Eintrittswahrscheinlichkeit ist die Wahrscheinlichkeit, mit der bestimmte Risiken, Chancen oder " +
            "Auswirkungen, die mit der Nachhaltigkeit eines Unternehmens verbunden sind, eintreten können.",
    "Finanzielle Wesentlichekeit": "Nachhaltigkeitsaspekte sind aus finanzieller Sicht wesentlich, wenn sie Risiken oder " +
            "Chancen mit sich bringen, die sich kurz-, mittel- oder langfristig auf die Finanzlage, die Ertragslage, die " +
            "Zahlungsströme, den Zugang zu Finanzmitteln oder die Kapitalkosten des Unternehmens auswirken (oder nach " +
            "vernünftigem Ermessen davon ausgegangen werden kann).",
    "Potenziell": "Potenziell bezieht sich auf zukünftige Effekte, die möglicherweise eintreten könnten.",
    "Schweregrad": "Der Schweregrad wird anhand der Faktoren Ausmaß, Umfang und Unabänderlichkeit bestimmt. Jedes der " +
            "drei Merkmale (Ausmaß, Umfang und Unabänderlichkeit) kann eine negative Auswirkung schwerwiegend machen. " +
            "Im Falle möglicher negativer Auswirkungen auf die Menschenrechte hat der Schweregrad der Auswirkungen " +
            "Vorrang vor ihrer Wahrscheinlichkeit. Bei tatsächlichen negativen Auswirkungen richtet sich die " +
            "Wesentlichkeit nach dem Schweregrad der Auswirkungen, bei potenziellen negativen Auswirkungen nach dem " +
            "Schweregrad und der Wahrscheinlichkeit der Auswirkungen. ",
    "Tatsächlich": "Tatsächlich beinhaltet bereits eingetretene Effekte.",
    "Umfang": "Umfang, d. h. wie weitverbreitet die negativen oder positiven Auswirkungen sind. Im Falle von" +
            " Umweltauswirkungen kann der Umfang als das von Umweltschäden betroffene Gebiet oder als ein bestimmter" +
            " geografischer Bereich verstanden werden. Im Falle von Auswirkungen auf Menschen kann der Umfang als die" +
            " Anzahl der betroffenen Personen verstanden werden.",
    "Unabänderlichkeit": "Die Unabänderlichkeit, d. h. ob und in welchem Umfang die negativen Auswirkungen verbessert werden" +
            " könnten, indem die Umwelt oder die betroffenen Menschen in ihren ursprünglichen Zustand zurückversetzt werden.",
}

const iroTypesOrder = ["Chance", "Risiko", "Auswirkung"];

type joined_iro = {
    iro: iro,
    topic: full_topic
}

interface RatingProps {
    currentProgress: number,
    setCurrentProgress: (value: (((prevState: number) => number) | number)) => void,
    totalProgress: number,
    setTotalProgress: (value: (((prevState: number) => number) | number)) => void
}

export const Rating = ({currentProgress, setCurrentProgress, totalProgress, setTotalProgress}: RatingProps) => {
    let [iros, setIros] = useState<joined_iro[]>([]);
    let [selectedIro, setSelectedIro] = useState<joined_iro | null>(null);
    let [ratings, setRatings] = useState<rating[]>([]);
    let [topics, setTopics] = useState<full_topic[]>([]);
    let [currentIros, setCurrentIros] = useState<joined_iro[]>([]);
    let [currentTopics, setCurrentTopics] = useState<full_topic[]>([]);
    let [area, setArea] = useState<Area>("E");

    async function initState() {
        let iros = await getIROs(keycloak.token ?? '');
        let topics = await getChosenTopics(keycloak.token ?? '');
        let joined = iros.map((iro) => {
            let cur_topic = topics.find((topic) => iro.fulltopic_id === topic.id);

            return {
                iro: iro,
                topic: cur_topic!
            }
        });

        setTopics(topics);
        setIros(joined);
        setCurrentIros(joined.filter((iro) => iro.topic?.Topic.code.startsWith(area)));
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));

        getRatings(keycloak.token ?? '').then(r => setRatings(r));
    }

    async function updateRating(rating: rating) {
        if (rating.id === null || rating.id === undefined) {
            let new_rating = await postRating(rating, keycloak.token ?? '');
            setRatings([...ratings, new_rating]);
        } else {
            await putRating(rating, keycloak.token ?? '');
            setRatings(ratings.map((r) => {
                if (r.id === rating.id)
                    return rating
                else
                    return r
            }));
        }
    }

    function sortJoinedIros(iros: joined_iro[]) {
        const groupedIros: { [key: string]: joined_iro[] } = {};

        iroTypesOrder.forEach(type => {
            groupedIros[type] = iros
                    .filter(iro => iro.iro.type === type)
                    .sort((a, b) => a.iro.text.localeCompare(b.iro.text));
        });

        return groupedIros;
    }

    function renderIroList(topic: full_topic) {
        let current_iros = currentIros.filter((iro) => iro.topic === topic)

        if (current_iros.length === 0) {
            return (
                    <div className={"text-center p-5"}>
                        Keine IROs.
                    </div>
            )
        }

        const groupedIros = sortJoinedIros(current_iros);

        return iroTypesOrder.map(type => (
                <div key={type} className={"mb-4"}>
                    {groupedIros[type].length > 0 && (
                            <div className={"ml-10"}>
                                <div>{type}:</div>
                                <ul className="list-disc list-inside">
                                    {groupedIros[type].map((iro) => (
                                            <li
                                                    key={iro.iro.id}
                                                    onClick={() => setSelectedIro(iro)}
                                                    style={{
                                                        ...(selectedIro === iro ? {"fontWeight": "bold"} : {"opacity": "0.6"}),
                                                        ...(isIroRated(iro) ? {"color": "var(--wilma-green)"} : {}),
                                                        padding: "5px",
                                                        borderRadius: "5px",
                                                    }}
                                                    className={"p-2 ml-4 cursor-pointer"}
                                            >
                                                {iro.iro.text}
                                            </li>
                                    ))}
                                </ul>
                            </div>
                    )}
                </div>
        ));
    }

    function isIroRated(iro: joined_iro) {
        return ratings.some(rating => {
            if (rating.iro_id !== iro.iro.id) {
                return false;
            }

            let isRated = true;

            switch (iro.iro.type) {
                case "Chance":
                case "Risiko":
                    isRated = isRated
                            && rating.financial_impact != null
                            && rating.financial_probability != null;
                    break;

                case "Auswirkung":

                    const {is_positive, is_reality} = rating;

                    if (is_positive && is_reality) {
                        isRated = isRated
                                && rating.impact_extent != null
                                && rating.impact_scope != null;
                    } else if (is_positive && !is_reality) {
                        isRated = isRated
                                && rating.impact_extent != null
                                && rating.impact_scope != null
                                && rating.impact_probability != null;
                    } else if (!is_positive && is_reality) {
                        isRated = isRated
                                && rating.impact_extent != null
                                && rating.impact_scope != null
                                && rating.impact_severity != null
                                && rating.impact_immutability != null;
                    } else {
                        isRated = isRated
                                && rating.impact_extent != null
                                && rating.impact_scope != null
                                && rating.impact_severity != null
                                && rating.impact_immutability != null
                                && rating.impact_probability != null;
                    }
                    break;

                default:
                    return false;
            }

            return isRated;
        });
    }

    function allIrosRated(topic: full_topic) {
        let current_iros = currentIros.filter((iro) => iro.topic === topic)

        if (current_iros.length === 0) {
            return false;
        }

        return current_iros.every((iro) => isIroRated(iro));
    }

    useEffect(() => {
        initState();
    }, []);

    useEffect(() => {
        setCurrentIros(iros.filter((iro) => iro.topic?.Topic.code.startsWith(area)));
        setCurrentTopics(topics.filter((topic) => topic.Topic.code.startsWith(area)));
    }, [area]);

    useEffect(() => {
        setSelectedIro(currentIros[0]);
    }, [currentIros]);

    useEffect(() => {
        getProgress("rating", keycloak.token ?? '').then(r => {
            setCurrentProgress(r.current)
            setTotalProgress(r.total)
        })
    }, [ratings])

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
                            {
                                    currentTopics.length > 0 &&
                                    currentTopics.map((topic) => {
                                        let cur_topic: sub_topic | sub_sub_topic = topic.SubSubTopic !== null ? topic.SubSubTopic : topic.SubTopic;

                                        return (
                                                <div
                                                        className={"p-5"}
                                                        key={topic.id}
                                                        title={topic.comment ?? undefined}
                                                >
                                                    <div style={{
                                                        ...(allIrosRated(topic) ? {"color": "var(--wilma-green)"} : {}),
                                                        padding: "5px",
                                                        borderRadius: "5px",
                                                    }}>
                                                        <b>{topic.Topic.name}</b>{cur_topic !== null ? ":" : ""} {cur_topic?.name} {allIrosRated(topic) ?
                                                            <FontAwesomeIcon icon={faCheck}/> : ""}
                                                    </div>
                                                    {renderIroList(topic)}
                                                </div>
                                        )
                                    })
                            }
                        </ul>
                    </div>
                    <div className={"h-full grow"}>
                        {
                                currentIros.length === 0 &&
                                <div className={"absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"}>
                                    Keine Themen.
                                </div>
                        }
                        {
                                selectedIro !== null && selectedIro !== undefined && (
                                        <RatingField
                                                iro={selectedIro.iro}
                                                rating={ratings.find((rating) => selectedIro.iro.id === rating.iro_id)}
                                                updateRating={updateRating}
                                        />
                                )
                        }
                    </div>

                    <div className={"grow h-full overflow-auto"}>
                        {
                                currentIros.length > 0 && (
                                        <div className={"flex flex-col items-center text-center mt-20"}>
                                            <b>Die Bewertungen entsprechen:</b><br/>
                                            <div className={"text-start"}>
                                                1 - sehr gering,<br/>
                                                2 - gering,<br/>
                                                3 - mittel,<br/>
                                                4 - hoch,<br/>
                                                5 - sehr hoch
                                            </div>
                                            <b className={"pt-12"}>Legende:</b><br/>
                                            <div className={"flex flex-col"}>
                                                {Object.entries(helpMessages).map(([key, message]) => (
                                                        <div key={key} className={"flex flex-row items-center"}>
                                                            <Help message={message}/>
                                                            {key}
                                                        </div>
                                                ))}
                                            </div>
                                        </div>
                                )
                        }
                    </div>

                    <div className="absolute bottom-4 w-full flex justify-center">
                        <NavButtons currProg={currentProgress} totalProg={totalProgress} prevUrl={"/iros"}
                                    nextUrl={"/matrix"}/>
                    </div>
                </div>
            </div>
    )
}