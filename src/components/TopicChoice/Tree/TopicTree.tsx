import React, {useState} from "react";
import {ListContainer} from "./ListContainer";
import Image from "next/image";
import './TopicTree.css';

export const TopicTree = (props: any) => {
    let [economic, setEconomic] = useState<boolean>(false);
    let [ecologic, setEcologic] = useState<boolean>(false);
    let [social, setSocial] = useState<boolean>(false);


    if (props.topics !== null)
        return (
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
                                updateTopic={props.updateTopic}
                                topics={props.topics}
                                areaString={"E"}
                                name={"Umwelt"}
                        />
                        <ListContainer
                                var={ecologic}
                                setVar={setEcologic}
                                updateTopic={props.updateTopic}
                                topics={props.topics}
                                areaString={"S"}
                                name={"Soziales"}
                        />
                        <ListContainer
                                var={social}
                                setVar={setSocial}
                                updateTopic={props.updateTopic}
                                topics={props.topics}
                                areaString={"G"}
                                name={"Unternehmensführung"}
                        />
                    </div>
                </div>
        );
}