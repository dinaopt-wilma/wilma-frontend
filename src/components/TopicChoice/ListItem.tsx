import React, {useEffect, useId, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faQuestion, faXmark} from "@fortawesome/free-solid-svg-icons";
import {get_definition} from "@/api/definitions";
import Link from "next/link";
import {Help} from "@/components/Help/Help";
import {full_topic, TopicType} from "@/types/topic";
import "./ListItem.css";

type ListItemProps = {
    item: full_topic;
    updateTopic: (item: full_topic, status: number | null, comment: string, supplyChain: string) => void;
    showMaybe: boolean;
    readonly?: boolean;
    className?: string;
    singleChoice?: boolean;
};

export const ListItem: React.FC<ListItemProps> = ({
                                                      item,
                                                      updateTopic,
                                                      showMaybe,
                                                      readonly,
                                                      className,
                                                      singleChoice
                                                  }) => {
    const topic = item.SubSubTopic ?? item.SubTopic ?? item.Topic;
    const [comment, setComment] = useState(item.comment ?? "");
    const [supplyChain, setSupplyChain] = useState(item.supply_chain ?? "");
    const [help, setHelp] = useState<any>(null);
    const [helpMessage, setHelpMessage] = useState<React.ReactElement<any> | null>(null);
    const id = useId();

    useEffect(() => {
        if (item.type === TopicType.ESRS)
            fetchHelpMessage().then(setHelpMessage);
    }, []);

    const fetchHelpMessage = async (): Promise<React.ReactElement<any> | null> => {
        let helpResponse = await get_definition(topic.name, "custom");

        if (helpResponse.error) {
            helpResponse = await get_definition(topic.name, "udb");

            if (helpResponse.error) {
                helpResponse = await get_definition(topic.name, "wiktionary");
            }
        }

        setHelp(helpResponse);

        if (helpResponse?.payload?.definition) {
            return (
                    <div>
                        {helpResponse.payload.definition}
                        <br/>
                        <br/>
                        Quelle: {helpResponse.payload.source}
                    </div>
            );
        }

        return null;
    };

    const handleUpdate = () => updateTopic(item, item.status, comment, supplyChain);

    return (
            <li key={id} className={`topic-card-item ${className}`}>
                <div className="flex flex-row items-start p-2">
                    <div>
                        <b>
                            ({item.Topic.code}) {item.Topic.name}
                            {item.SubTopic ? ":" : ""}
                        </b>
                        <br/>
                        {item.SubTopic && (
                                <div>
                                    {item.SubTopic.name}
                                    {item.SubSubTopic ? ":" : ""}
                                </div>
                        )}
                        {item.SubSubTopic && (
                                <div>
                                    {item.SubSubTopic.name}
                                    <br/>
                                </div>
                        )}
                        <br/>
                    </div>

                    <div className="grow"/>

                    {
                            helpMessage && (
                                    <Link href={help?.payload.source !== "Eigene Definition" ? help.payload.source : "#"}>
                                        <Help message={helpMessage}/>
                                    </Link>
                            )
                    }
                </div>

                <div className={"flex-spacer"}/>

                <input
                        type="text"
                        value={supplyChain}
                        placeholder="Hinweis Wertschöpfungskette"
                        className="w-full"
                        onChange={(e) => setSupplyChain(e.target.value)}
                        onBlur={handleUpdate}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleUpdate();
                        }}
                />

                <input
                        type="text"
                        value={comment}
                        placeholder="Begründung"
                        className="w-full mt-2 mb-5"
                        onChange={(e) => setComment(e.target.value)}
                        onBlur={handleUpdate}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleUpdate();
                        }}
                />

                {
                        !readonly && (
                                <div className="topic-responses">
                                    {
                                            !singleChoice && (
                                                    <button onClick={() => updateTopic(item, YES, comment, supplyChain)} title="Ja">
                                                        <FontAwesomeIcon icon={faCheck}/>
                                                    </button>
                                            )
                                    }
                                    {showMaybe && (
                                            <button onClick={() => updateTopic(item, MAYBE, comment, supplyChain)}
                                                    title="Vielleicht">
                                                <FontAwesomeIcon icon={faQuestion}/>
                                            </button>
                                    )}
                                    {
                                        singleChoice ? (
                                                <button onClick={() => updateTopic(item, item.status !== NO ? NO : YES, comment, supplyChain)}
                                                        title={item.status !== NO ? "Entfernen" : "Hinzufügen"}>
                                                    <FontAwesomeIcon icon={item.status !== NO ? faXmark : faCheck}/>
                                                </button>
                                        ) : (
                                                <button onClick={() => updateTopic(item, NO, comment, supplyChain)}
                                                        title="Nein">
                                                    <FontAwesomeIcon icon={faXmark}/>
                                                </button>
                                        )
                                    }
                                </div>
                        )
                }
            </li>
    );
};
