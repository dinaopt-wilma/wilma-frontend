import React, {useEffect, useId, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faInfo, faQuestion, faXmark} from "@fortawesome/free-solid-svg-icons";
import "./ListItem.css";
import {get_definition} from "@/api/definitions";
import Link from "next/link";

export const ListItem = (props) => {
    let topic = props.item.SubSubTopic !== null ? props.item.SubSubTopic : props.item.SubTopic;
    let [comment, setComment] = useState(props.item.comment !== null ? props.item.comment : "");
    let [supplyChain, setSupplyChain] = useState(props.item.supply_chain !== null ? props.item.supply_chain : "");
    const [showHelp, setShowHelp] = useState(false);
    const [helpPosition, setHelpPosition] = useState({x: 0, y: 0});
    let [help, setHelp] = useState(null);
    let [helpMessage, setHelpMessage] = useState(null);

    useEffect(() => {
        fetchHelpMessage().then(r => setHelpMessage(r));
    }, []);

    const handleMouseEnter = (e) => {
        const rect = e.target.getBoundingClientRect();
        setHelpPosition({x: rect.left, y: rect.top + rect.height});
        setShowHelp(true);
    };

    const handleMouseLeave = () => {
        setShowHelp(false);
    };

    async function fetchHelpMessage() {
        let help = await get_definition(topic.name, "custom");

        if (help.error !== "" && help.error !== undefined) {
            help = await get_definition(topic.name, "udb");

            if (help.error !== "" && help.error !== undefined) {
                help = await get_definition(topic.name, "wiktionary");
            }
        }

        setHelp(help);

        if (help.payload.definition !== undefined) {
            return <div>
                {help.payload.definition}
                <br/> <br/>
                Quelle: {help.payload.source}
            </div>;
        } else {
            return null;
        }
    }

    return (
        <li key={useId()}>
            <div className="flex flex-row items-start p-2">
                <div>
                    <b>({props.item.Topic.code}) {props.item.Topic.name}{props.item.SubTopic ? ":" : ""}</b> <br/>
                    {
                        props.item.SubTopic && (
                            <div>
                                {props.item.SubTopic?.name}{props.item.SubSubTopic ? ":" : ""}
                            </div>
                        )
                    }
                    {
                        props.item.SubSubTopic && (
                            <div>
                                {props.item.SubSubTopic?.name} <br/>
                            </div>
                        )
                    }
                    <br/>
                </div>

                <div className="grow"/>

                {
                    helpMessage !== null ?
                        <Link href={help.payload.source}>
                            <button
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                                onClick={() => {

                                }}
                            >
                                <FontAwesomeIcon icon={faInfo}/>
                            </button>
                        </Link> : null
                }
            </div>
            <input
                type={"text"}
                value={supplyChain}
                placeholder={"Hinweis Lieferkette"}
                className={"w-full mt-1"}
                onChange={e => {
                    setSupplyChain(e.target.value);
                }}

                onBlur={() => {
                    props.updateTopic(props.item, props.item.status, comment, supplyChain);
                }}

                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        props.updateTopic(props.item, props.item.status, comment, supplyChain);
                    }
                }}
            />
            <input
                type={"text"}
                value={comment}
                placeholder={"Kommentar (optional)"}
                className={"w-full mt-5"}
                onChange={e => {
                    setComment(e.target.value);
                }}

                onBlur={() => {
                    props.updateTopic(props.item, props.item.status, comment, supplyChain);
                }}

                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        props.updateTopic(props.item, props.item.status, comment, supplyChain);
                    }
                }}
            />
            <div className={"topic-responses"}>
                <button onClick={() => props.updateTopic(props.item, YES, comment, supplyChain)} title={'Ja'}>
                    <FontAwesomeIcon icon={faCheck}/>
                </button>
                {
                    props.showMaybe && (
                        <button onClick={() => props.updateTopic(props.item, MAYBE, comment, supplyChain)}
                                title={'Vielleicht'}>
                            <FontAwesomeIcon icon={faQuestion}/>
                        </button>
                    )
                }
                <button onClick={() => props.updateTopic(props.item, NO, comment, supplyChain)}
                        title={'Nein'}>
                    <FontAwesomeIcon icon={faXmark}/>
                </button>
            </div>

            {showHelp && (
                <div
                    className={"help-box"}
                    style={{
                        top: helpPosition.y,
                        left: helpPosition.x
                    }}
                >
                    {helpMessage}
                </div>
            )}
        </li>
    );
};
