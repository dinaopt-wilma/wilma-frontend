import {full_topic, TopicType} from "@/types/topic";
import {useTopicContext} from "@/app/topics/context";
import React, {useMemo, useState} from "react";
import {ListItem} from "@/components/TopicChoice/ListItem";
import "./VSMEView.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleUp} from "@fortawesome/free-solid-svg-icons/faAngleUp";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";
import {NO} from "@/constants/topic_status";
import {CustomTopics} from "@/components/TopicChoice/CustomTopic/CustomTopics";
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";
import {sortTopics} from "@/util/sort";
import {Help} from "@/components/Help/Help";
import Image from "next/image";

interface VSMEViewProps {
    topics: full_topic[];
    setTopics: (topics: full_topic[]) => void;
    updateTopic: (topic: full_topic, status: number | null, comment: string, supplyChain: string) => Promise<void>;
}

export const VSMEView = ({topics, setTopics, updateTopic}: VSMEViewProps) => {
    const {topicLevel} = useTopicContext();
    const baseTopics = useMemo(() => {
        return sortTopics(topics.filter((topic) => topic.type === TopicType.VSME_BASE));
    }, [topics]);
    const extraTopics = useMemo(() => {
        return sortTopics(topics.filter((topic) => topic.type === TopicType.VSME_EXTRA));
    }, [topics, topicLevel]);
    const [showBase, setShowBase] = useState(false);
    const [showExtra, setShowExtra,] = useState(false);
    const [showCustom, setShowCustom] = useState(false);

    function renderTopics(topics: full_topic[]) {
        return topics.map((topic: full_topic) => {
            return (
                    <ListItem
                            key={topic.id}
                            item={topic}
                            updateTopic={updateTopic}
                            showMaybe={false}
                            readonly={topic.type === TopicType.VSME_BASE}
                            className={
                                topic.type !== TopicType.VSME_BASE &&
                                topic.status === NO ? "rejected" : undefined
                            }
                            singleChoice={true}
                    />
            )
        })
    }

    return (
            <div className={"vsme-container"}>
                <div className={"heading-container"} onClick={() => setShowBase(!showBase)}>
                    <button>
                        <FontAwesomeIcon icon={showBase ? faAngleUp : faAngleDown}/>
                    </button>
                    <h3>Basismodul</h3>
                    <Help
                            message={
                                <Image src={"/images/vsme_base.png"} width={800} height={800}
                                       alt={"Überblick Basismodul"}/>
                            }
                    />
                </div>
                <span>Das Basismodul des VSME ist ein freiwilliger Berichtsrahmen für KMU und enthält Mindestanforderungen. Zu den Themen des Basismoduls können Sie weitere Informationen eingeben.
                <br/>Hinweis: Bitte beachten Sie, dass die übergreifenden Inhalte des VSME hier nicht aufgeführt werden.</span>
                {
                        showBase && (
                                <ul>
                                    {renderTopics(baseTopics)}
                                </ul>
                        )
                }
                {
                        topicLevel === TopicType.VSME_EXTRA && (
                                <>
                                    <div className={"heading-container"} onClick={() => setShowExtra(!showExtra)}>
                                        <button>
                                            <FontAwesomeIcon icon={showExtra ? faAngleUp : faAngleDown}/>
                                        </button>
                                        <h3>Umfassendes Modul</h3>
                                        <Help
                                                message={
                                                    <Image src={"/images/vsme_extra.png"} width={800} height={800}
                                                           alt={"Überblick Umfassendes Modul"}/>
                                                }
                                        />
                                    </div>
                                    <span>Das umfassende Modul des VSME bietet vertiefende Inhalte. Diese Themen können optional übersprungen werden, indem sie mit dem &quot;
                                        <FontAwesomeIcon
                                                icon={faXmark}/>&quot; entfernt werden.
                                        Entfernte Themen können jederzeit mit einem Klick auf das &quot;<FontAwesomeIcon
                                                icon={faCheck}/>&quot; wiederhergestellt werden.
                                        <br/>Hinweis: Bitte beachten Sie, dass die übergreifenden Inhalte des VSME hier nicht aufgeführt werden.
                                    </span>
                                    {
                                            showExtra && (
                                                    <ul>
                                                        {renderTopics(extraTopics)}
                                                    </ul>
                                            )
                                    }
                                </>
                        )
                }
                <div className={"heading-container"} onClick={() => setShowCustom(!showCustom)}>
                    <button>
                        <FontAwesomeIcon icon={showCustom ? faAngleUp : faAngleDown}/>
                    </button>
                    <h3>Eigene Themen</h3>
                </div>
                <span>Hier können Sie optional eigene Themen definieren.</span>
                <div className={"custom-input-wrapper"}>
                    {
                            showCustom && (
                                    <CustomTopics topics={topics} setTopics={setTopics}/>
                            )
                    }
                </div>
            </div>
    )
}