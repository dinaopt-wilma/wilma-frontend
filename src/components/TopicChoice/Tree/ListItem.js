import React, {useId} from "react";
import {NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";

export const ListItem = (props) => {
    let topic = props.item.SubSubTopic !== null ? props.item.SubSubTopic : props.item.SubTopic;

    return (
        <li key={useId()}>
            <b>{props.item.Topic.name}:</b> <br/>
            {topic.name}
            <div className={"topic-responses"}>
                <button onClick={() => props.updateTopic(props.item, YES)} title={'Ja'}>
                    <FontAwesomeIcon icon={faCheck}/>
                </button>
                <button onClick={() => props.updateTopic(props.item, NO)}
                        title={'Nein'}>
                    <FontAwesomeIcon icon={faXmark}/>
                </button>
            </div>
        </li>
    )
}