import React, {useState} from "react";
import {NO, YES} from "@/constants/topic_status";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";
import {faAngleRight} from "@fortawesome/free-solid-svg-icons/faAngleRight";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";

export const ListItem = (props) => {
    let [show, setShow] = useState(false);

    return (
        <li key={props.item.id}>
            <button onClick={() => setShow(!show)} style={{width: "35px"}}>
                <FontAwesomeIcon icon={show ? faAngleDown : faAngleRight}/>
            </button>
            <b>{props.item.name}</b> <br/>
            {
                show ? (
                    <div style={{marginLeft: "1rem", marginRight: "1rem"}}>
                        {props.item.desc}
                    </div>
                ) : null
            }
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