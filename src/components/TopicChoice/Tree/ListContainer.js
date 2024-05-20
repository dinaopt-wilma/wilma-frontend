import React, {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";
import {faAngleUp} from "@fortawesome/free-solid-svg-icons/faAngleUp";
import {ListItem} from "./ListItem";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons/faAngleLeft";
import {faAngleRight} from "@fortawesome/free-solid-svg-icons/faAngleRight";
import {MAYBE} from "@/constants/topic_status";
import "./ListContainer.css"
import "./TopicTree.css"

export const ListContainer = (props) => {
    let [page, setPage] = useState(0);

    function getNumberOfTopics() {
        return props.topics.filter((item) => {
            let topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic;
            if (item.Topic.code.startsWith(props.areaString) && (topic.status === null || topic.status === MAYBE))
                return item;
        }).length;
    }

    function renderTopics() {
        let topics = props.topics.filter((item) => {
            let topic = item.SubSubTopic !== null ? item.SubSubTopic : item.SubTopic;
            if (item.Topic.code.startsWith(props.areaString) && (topic.status === null || topic.status === MAYBE))
                return item;
        });

        return topics.slice(page * 5, page * 5 + 5).map((item, index) => {
            return (
                <ListItem
                    key={index}
                    item={item}
                    updateTopic={props.updateTopic}
                />
            );
        });
    }

    return (
        <div className={"list-wrapper"}>
            <div className={"list-header"} style={{margin: "10px"}}>
                {
                    page > 0 ?
                        <button
                            onClick={() => {
                                setPage((page - 1));
                            }}
                            style={{width: "30px"}}
                        >
                            <FontAwesomeIcon icon={faAngleLeft}/>
                        </button>
                        : <div style={{width: "30px"}}/>
                }
                <div style={{marginRight: "30px"}}>
                    <button onClick={() => props.setVar(!props.var)}>
                        {props.var ?
                            <FontAwesomeIcon icon={faAngleDown}/> :
                            <FontAwesomeIcon icon={faAngleUp}/>}
                    </button>
                    {props.name}
                </div>
                {
                    page < (getNumberOfTopics() / 5 - 1) ?
                        <button
                            onClick={() => {
                                setPage((page + 1));
                            }}
                            style={{width: "30px"}}
                        >
                            <FontAwesomeIcon icon={faAngleRight}/>
                        </button> : <div style={{width: "30px"}}/>
                }
            </div>
            {
                props.var ?
                    <div className={"list"}>
                        <ul style={{listStyleType: "none"}}>
                            {renderTopics()}
                        </ul>
                    </div>
                    : null
            }
        </div>
    )
}