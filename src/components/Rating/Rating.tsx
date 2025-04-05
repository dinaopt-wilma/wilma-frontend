'use client'
import React, {useEffect, useState} from "react";
import {getIROs} from "@/api/iros";
import {getRatings, postRating, putRating} from "@/api/ratings";
import AreaHeader, {Area} from "@/components/AreaHeader/AreaHeader";
import {getChosenTopics} from "@/api/topics";
import "@/components/IROs/IROView/IROView.css";
import {RatingField} from "@/components/Rating/RatingField/RatingField";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import {getProgress} from "@/api/progress";
import {keycloak} from "@/auth/keycloak";
import NavButtons from "@/components/NavButtons/NavButtons";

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
    let [tutorial, setTutorial] = useState(false);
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

    function renderIroList(topic: full_topic) {
        let current_iros = currentIros.filter((iro) => iro.topic === topic)

        if (current_iros.length === 0) {
            return (
                    <div className={"text-center p-5"}>
                        Keine IROs.
                    </div>
            )
        }


        return current_iros.map((iro) => {
            return (
                    <li
                            key={iro.iro.id}
                            onClick={() => setSelectedIro(iro)}
                            style={selectedIro === iro ? {"fontWeight": "bold"} : {"opacity": "0.6"}}
                            className={"p-5"}
                    >
                        <b>{iro.iro.type}:</b> {iro.iro.text}
                    </li>
            )
        })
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
            <>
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
                                                    <div className={"p-5"} key={topic.id}>
                                                        <div>
                                                            <b>{topic.Topic.name}</b>{cur_topic !== null ? ":" : ""} {cur_topic?.name}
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

                        <div className={"grow h-full"}>
                            {
                                    currentIros.length > 0 && (
                                            <div className={"flex flex-col items-center text-center mt-20"}>
                                                Die Bewertungen entsprechen:<br/>
                                                <div className={"text-start"}>
                                                    1 - sehr gering,<br/>
                                                    2 - gering,<br/>
                                                    3 - mittel,<br/>
                                                    4 - hoch,<br/>
                                                    5 - sehr hoch
                                                </div>
                                            </div>
                                    )
                            }
                        </div>
                    </div>

                    <div className="absolute bottom-4 w-full flex justify-center">
                        <NavButtons currProg={currentProgress} totalProg={totalProgress} prevUrl={"/iros"}
                                    nextUrl={"/matrix"}/>
                    </div>
                </div>
            </>
    )
}