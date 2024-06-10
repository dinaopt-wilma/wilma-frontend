'use client'
import {Header} from "@/components/Header/Header";
import React, {useEffect, useState} from "react";
import {getTopics} from "@/utils/backend_connections/topics";
import {YES} from "@/constants/topic_status";
import {getRatings} from "@/utils/backend_connections/ratings";
import {RatingField} from "@/components/RatingField/RatingField";
import Image from "next/image";
import Link from "next/link";
import ReactJoyride, {STATUS} from "react-joyride";
import {joyrideState} from "@/app/rating/JoyrideSteps";

export default function Rating() {
    let [ratings, setRatings] = useState<rating[]>([]);
    const [topics, setTopics] = useState<full_topic[]>([]);
    let [done, setDone] = useState(false);
    let [edit, setEdit] = useState(false);
    let [tutorial, setTutorial] = useState(!done);

    useEffect(() => {
        getRatings().then(r => {
            let items = r.map((item: any) => {
                return item.Rating;
            });
            setRatings(items);
        });

        getTopics().then(r => {
            let items = r.filter((item: full_topic) => {
                let topic: sub_topic | sub_sub_topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic;
                if (topic.status === YES)
                    return item;
            });
            let idx = 0;
            let topics: full_topic[] = []

            for (let item of items) {
                item = {
                    ...item,
                    "id": idx
                };
                idx += 1;
                topics = [...topics, item]
            }

            setTopics(topics);
        });
    }, []);

    useEffect(() => {
        if (topics.length !== 0 && ratings.length !== 0 && topics.length <= ratings.length) {
            let pending = ratings.filter((rating) => {
                if (!checkAnswered(rating))
                    return rating;
            });
            if (pending.length === 0)
                setDone(true);
        }
    }, [topics, ratings]);

    function checkAnswered(rating: rating): boolean {
        if (rating.scope !== null && rating.scale !== null) {
            if (rating.impact === "Negativ") {
                if (rating.changeability === null) {
                    return false;
                }
            }
            if (!rating.fact) {
                if (rating.probability === null) {
                    return false;
                }
            }
            return true;
        }
        return false;
    }

    function handleJoyrideCallback(data: any) {
        const {action, index, status, type} = data;

        if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
            setTutorial(false);
        }
    }

    return (
        <div className={"mb-28"}>
            <ReactJoyride
                steps={joyrideState.steps}
                callback={handleJoyrideCallback}
                disableScrolling={true}
                run={tutorial}
                scrollToFirstStep={true}
                continuous={true}
                showSkipButton={true}
                styles={{
                    options: {
                        primaryColor: 'var(--wilma-green)',
                        zIndex: 99999,
                    },
                }}
            />
            <Header area={"Themenbewertung"}/>
            {
                done && !edit ?
                    <div className="flex flex-col items-center">
                        <Image
                            src={"/images/wilma/thumbs_up.png"}
                            alt={"wilma thumbs"}
                            width={250}
                            height={250}
                        />
                        <a>Sie haben alle Themen erfolgreich bewertet</a>
                        <Link href={"/kpis"}>
                            <button className={"mt-4"}>
                                Weiter
                            </button>
                        </Link>
                        <button className={"mt-4"} onClick={() => setEdit(true)}>
                            Bewertungen bearbeiten
                        </button>
                    </div>
                    :
                    <div className={"topics-main"}>
                        {
                            topics.map((item) => {
                                let is_sub_sub: boolean = item.SubSubTopic !== null;

                                let rating = ratings.filter((rating) => {
                                    if (is_sub_sub) {
                                        if (rating.sub_sub_topic_id === item.SubSubTopic?.id)
                                            return rating;
                                    } else {
                                        if (rating.sub_topic_id === item.SubTopic.id)
                                            return rating;
                                    }
                                });

                                return (
                                    <RatingField
                                        topic={item}
                                        answer={rating[0] !== undefined ? rating[0] : null}
                                        key={item.id}
                                    />
                                )
                            })
                        }
                    </div>
            }
        </div>
    )
}