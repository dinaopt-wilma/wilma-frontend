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

    function sortTopics(topics: full_topic[]): full_topic[] {
        const primaryOrder: Record<string, number> = {
            E: 0,
            S: 1,
            G: 2
        };

        return topics.sort((a, b) => {
            const [aMain, aRest] = a.Topic.code.split("-");
            const [bMain, bRest] = b.Topic.code.split("-");

            const primaryDiff = primaryOrder[aMain] - primaryOrder[bMain];
            if (primaryDiff !== 0) return primaryDiff;

            if (!aRest || !bMain || !bRest) return primaryDiff;

            const aLetter = aRest[0];
            const bLetter = bRest[0];
            if (aLetter !== bLetter) {
                return aLetter.localeCompare(bLetter);
            }

            const aNum = parseInt(aRest.slice(1), 10);
            const bNum = parseInt(bRest.slice(1), 10);

            return aNum - bNum;
        });
    }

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