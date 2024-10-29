'use client'
import React, {useEffect, useState} from "react";
import {STATUS} from "react-joyride";
import {getIROs} from "@/api/iros";
import {getRatings, postRating, putRating} from "@/api/ratings";
import AreaHeader, {Area} from "@/components/AreaHeader/AreaHeader";
import {getChosenTopics} from "@/api/topics";
import "@/components/IROs/IROView/IROView.css";
import {RatingField} from "@/components/Rating/RatingField/RatingField";

type joined_iro = {
    iro: iro,
    topic: full_topic
}

export const Rating = () => {
    let [iros, setIros] = useState<joined_iro[]>([]);
    let [selectedIro, setSelectedIro] = useState<joined_iro | null>(null);
    let [ratings, setRatings] = useState<rating[]>([]);
    let [topics, setTopics] = useState<full_topic[]>([]);
    let [currentIros, setCurrentIros] = useState<joined_iro[]>([]);
    let [tutorial, setTutorial] = useState(false);
    let [area, setArea] = useState<Area>("E");

    async function initState() {
        let iros = await getIROs();
        let topics = await getChosenTopics();
        let joined = iros.map((iro) => {
            let cur_topic = topics.find((topic) => iro.fulltopic_id === topic.id);

            return {
                iro: iro,
                topic: cur_topic!
            }
        });

        setIros(joined);
        setCurrentIros(joined.filter((iro) => iro.topic.Topic.code.startsWith(area)));

        getRatings().then(r => setRatings(r));
    }

    async function updateRating(rating: rating) {
        if (rating.id === null) {
            let new_rating = await postRating(rating);
            setRatings([...ratings, new_rating]);
        } else {
            await putRating(rating);
            setRatings(ratings.map((r) => {
                if (r.id === rating.id)
                    return rating
                else
                    return r
            }));
        }
    }

    useEffect(() => {
        initState();
    }, []);

    useEffect(() => {
        setCurrentIros(iros.filter((iro) => iro.topic.Topic.code.startsWith(area)));
    }, [area]);

    useEffect(() => {
        setSelectedIro(currentIros[0]);
    }, [currentIros]);

    function handleJoyrideCallback(data: any) {
        const {action, index, status, type} = data;

        if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
            setTutorial(false);
        }
    }

    return (
            <>
                <div className={"flex flex-col items-center pt-5 h-[85vh]"}>
                    <AreaHeader area={area} setArea={setArea}/>
                    <div className={"flex flex-row w-full"}>
                        <div className={"iro-sidebar"}>
                            <ul>
                                {
                                    currentIros.map((iro) => {
                                        return (
                                                <li
                                                        key={iro.iro.id}
                                                        onClick={() => setSelectedIro(iro)}
                                                        style={selectedIro === iro ? {"fontWeight": "bold"} : {"opacity": "0.6"}}
                                                >
                                                    <b>{iro.iro.type}:</b> {iro.iro.text}
                                                </li>
                                        )
                                    })
                                }
                            </ul>
                        </div>
                        <div>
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
                    </div>
                </div>
            </>
    )
}