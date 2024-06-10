'use client'
import {Header} from "@/components/Header/Header";
import {useEffect, useState} from "react";
import {getTopics} from "@/utils/backend_connections/topics";
import {YES} from "@/constants/topic_status";
import {getRatings} from "@/utils/backend_connections/ratings";
import {RatingField} from "@/components/RatingField/RatingField";

export default function Rating() {
    let [ratings, setRatings] = useState<rating[]>([]);
    const [topics, setTopics] = useState<full_topic[]>([]);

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
            setTopics(items);
        });
    }, []);

    return (
        <div className={"mb-28"}>
            <Header area={"Themenbewertung"}/>
            <div>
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
                            <RatingField topic={item} answer={rating[0] !== undefined ? rating[0] : null} />
                        )
                    })
                }
            </div>
        </div>
    )
}