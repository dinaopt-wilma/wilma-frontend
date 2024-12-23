import React, {useEffect, useId, useState} from "react";
import {MAYBE, NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faInfo, faQuestion, faXmark} from "@fortawesome/free-solid-svg-icons";
import "./ListItem.css";
import {get_definition} from "@/api/definitions";

export const ListItem = (props) => {
    let topic = props.item.SubSubTopic !== null ? props.item.SubSubTopic : props.item.SubTopic;
    let [comment, setComment] = useState(props.item.comment !== null ? props.item.comment : "");
    const [showHelp, setShowHelp] = useState(false);
    const [helpPosition, setHelpPosition] = useState({x: 0, y: 0});
    let [helpMessage, setHelpMessage] = useState("");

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
        let help = await get_definition(topic.name);

        return <div>
            {help.payload.definition}
            <br /> <br />
            Quelle: {help.payload.source}
        </div>;
    }

    return (
        <li key={useId()}>
            <div className="flex flex-row items-start p-2">
                <div>
                    <b>{props.item.Topic.name}{topic ? ":" : ""}</b> <br/>
                    {topic?.name}
                </div>

                <div className="grow"/>

                <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <FontAwesomeIcon icon={faInfo}/>
                </button>
            </div>
            <input
                type={"text"}
                value={comment}
                placeholder={"Kommentar (optional)"}
                className={"w-full mt-1"}
                onChange={e => {
                    setComment(e.target.value);
                }}

                onBlur={() => {
                    props.updateTopic(props.item, props.item.status, comment);
                }}

                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        props.updateTopic(props.item, props.item.status, comment);
                    }
                }}
            />
            <div className={"topic-responses"}>
                <button onClick={() => props.updateTopic(props.item, YES, comment)} title={'Ja'}>
                    <FontAwesomeIcon icon={faCheck}/>
                </button>
                {
                    props.showMaybe && (
                        <button onClick={() => props.updateTopic(props.item, MAYBE, comment)}
                                title={'Vielleicht'}>
                            <FontAwesomeIcon icon={faQuestion}/>
                        </button>
                    )
                }
                <button onClick={() => props.updateTopic(props.item, NO, comment)}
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
