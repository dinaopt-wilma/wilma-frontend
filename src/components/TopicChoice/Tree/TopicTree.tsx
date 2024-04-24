import React, {useState} from "react";
import './TopicTree.css';
import Link from "next/link";
import {putTopic} from "@/utils/backend_connections";
import {ListContainer} from "./ListContainer";
import Image from "next/image";

export const TopicTree = (props: any) => {
    let [economic, setEconomic] = useState<boolean>(false);
    let [ecologic, setEcologic] = useState<boolean>(false);
    let [social, setSocial] = useState<boolean>(false);

    async function updateTopic(topic: topic, status: number) {
        let updated: topic = topic;
        topic.status = status;
        await putTopic(updated);

        const newList = props.topics.map((item: topic) => {
            if (item.id === topic.id) {
                return updated;
            }
            return item;
        });
        props.setTopics(newList);
    }

    if (props.topics !== null)
        return (
            <div>
                {props.done ?
                    <div className={"topic-tree"}>
                        <Link href={"/ranking"}>
                            Sie haben die Auswahl erfolgreich abgeschlossen.
                            Klicken Sie hier, um fortzufahren.
                        </Link>
                    </div> :
                    <div className={"topic-tree"}>
                        {
                            props.showWilma ?
                                <div className={"wilma"}>
                                    <Image
                                        src="/images/wilma/thumbs_up.png"
                                        alt="wilma_thumbs"
                                        height={256}
                                        width={256}
                                    />
                                </div>
                                : null
                        }
                        <div className={"item-container"}>
                            <ListContainer
                                var={economic}
                                setVar={setEconomic}
                                updateTopic={updateTopic.bind(this)}
                                topics={props.topics}
                                areaString={"1 - Ökonomie"}
                                name={"Ökonomisch"}
                            />
                            <ListContainer
                                var={ecologic}
                                setVar={setEcologic}
                                updateTopic={updateTopic.bind(this)}
                                topics={props.topics}
                                areaString={"2 - Ökologie"}
                                name={"Ökologisch"}
                            />
                            <ListContainer
                                var={social}
                                setVar={setSocial}
                                updateTopic={updateTopic.bind(this)}
                                topics={props.topics}
                                areaString={"3 - Soziales"}
                                name={"Sozial"}
                            />
                        </div>
                    </div>
                }
            </div>
        );
}