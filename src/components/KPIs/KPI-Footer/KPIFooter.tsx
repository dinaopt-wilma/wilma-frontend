'use client'
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React, {FC, useCallback, useEffect} from "react";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons/faAngleLeft";
import {faAngleRight} from "@fortawesome/free-solid-svg-icons/faAngleRight";
import "./KPIFooter.css";

interface KPIFooterProps {
    topics: full_topic[],
    selected: number | null,
    setSelected: any
}

export const KPIFooter: FC<KPIFooterProps> = (props) => {
    useEffect(() => {
        props.setSelected(null);
    }, [props.topics]);

    function onNext() {
        if (props.topics.length === 0) {
            props.setSelected(null);
            return
        }

        if (props.selected == null) {
            props.setSelected(0);
        } else if (props.selected === props.topics.length - 1) {
            props.setSelected(null);
        } else {
            props.setSelected(props.selected + 1);
        }
    }

    function onPrev() {
        if (props.topics.length === 0) {
            props.setSelected(null);
            return
        }

        if (props.selected == null) {
            props.setSelected(props.topics.length - 1);
        } else if (props.selected === 0) {
            props.setSelected(null);
        } else {
            props.setSelected(props.selected - 1);
        }
    }

    return (
        <div className={"kpi-footer"}>

            {props.topics.length > 0 ? (
                <button onClick={() => onPrev()}>
                    <FontAwesomeIcon
                        icon={faAngleLeft}
                        size="2x"
                    />
                </button>
            ) : <div />}

            <a className={"text-center"}>
                {
                    props.selected === null ?
                        "Übersicht" :
                        props.topics.length > 0 && props.selected < props.topics.length && (
                            props.topics[props.selected].SubSubTopic !== null ?
                                props.topics[props.selected].SubSubTopic?.name :
                                props.topics[props.selected].SubTopic.name
                        )
                }
            </a>

            {props.topics.length > 0 ? (
                <button onClick={() => onNext()}>
                    <FontAwesomeIcon
                        icon={faAngleRight}
                        size="2x"
                    />
                </button>
            ) : <div />}
        </div>
    )
}