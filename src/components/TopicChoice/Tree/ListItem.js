import React, {useId, useState} from "react";
import {NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";

export const ListItem = (props) => {
    let topic = props.item.SubSubTopic !== null ? props.item.SubSubTopic : props.item.SubTopic;
    let [comment, setComment] = useState(props.item.comment !== null ? props.item.comment : "");

    return (
        <li key={useId()}>
            <b>{props.item.Topic.name}{topic ? ":" : ""}</b> <br/>
            {topic?.name}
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
                <button onClick={() => props.updateTopic(props.item, NO, comment)}
                        title={'Nein'}>
                    <FontAwesomeIcon icon={faXmark}/>
                </button>
            </div>
        </li>
    )
}