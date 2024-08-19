'use client'
import React, {useEffect, useState} from "react";
import {getRatings} from "@/api/ratings";
import {getChosenTopics} from "@/api/topics";
import ReactJoyride, {STATUS} from "react-joyride";
import Image from "next/image";
import Link from "next/link";
import {RatingField} from "@/components/Rating/RatingField/RatingField";
import {joyrideState} from "@/app/rating/JoyrideSteps";

export const Rating = () => {
    let [ratings, setRatings] = useState<rating[]>([]);
    let [topics, setTopics] = useState<full_topic[]>([]);
    let [done, setDone] = useState(false);
    let [edit, setEdit] = useState(false);
    let [tutorial, setTutorial] = useState(!done);

    useEffect(() => {
        getRatings().then(r => {
            setRatings(r);
        });

        getChosenTopics().then(r => setTopics(r));
    }, []);

    useEffect(() => {
        if (topics.length !== 0 && ratings.length !== 0 && topics.length <= ratings.length) {
            let pending = ratings.filter((rating) => {
                if (!checkAnswered(rating))
                    return rating;
            });
            if (pending.length === 0) {
                setDone(true);
            }
        }
    }, [topics, ratings]);

    function checkAnswered(rating: rating): boolean {
        if (rating.scope !== null && rating.scale !== null) {
            if (rating.impact === "NEGATIVE") {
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
        <>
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
                                let current_ratings = ratings.filter((rating) => {
                                    if (rating.full_topic_id === item.id) {
                                        return rating;
                                    }
                                });

                                let financial_rating;
                                let effect_rating;

                                if (current_ratings.length > 0) {
                                    financial_rating = current_ratings.filter((rating) => {
                                        if (rating.type === 'Finanzielle Wesentlichkeit') {
                                            return rating
                                        }
                                    })

                                    effect_rating = current_ratings.filter((rating) => {
                                        if (rating.type === 'Wesentlichkeit der Auswirkungen') {
                                            return rating
                                        }
                                    })
                                }

                                return (
                                    <RatingField
                                        key={item.id}
                                        topic={item}
                                        financial_answer={financial_rating !== undefined && financial_rating[0] !== undefined ? financial_rating[0] : null}
                                        effect_answer={effect_rating !== undefined && effect_rating[0] !== undefined ? effect_rating[0] : null}
                                    />
                                )
                            })
                        }
                    </div>
            }
        </>
    )
}