import {IRORating, TopicItem} from "@/types/topic_details";
import {TopicSummary} from "@/components/SummaryDashboard/SummaryDashboard";
import React, {useEffect, useMemo} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faTimes} from "@fortawesome/free-solid-svg-icons";
import "./TopicDetailModal.css";
import {IroTable} from "@/components/IROTable/IROTable";

interface TopicDetailModalProps {
    topic: TopicSummary;
    onClose: () => void;
}

export default function TopicDetailModal({topic, onClose}: TopicDetailModalProps) {
    const allIros = useMemo(() => {
        const iros: Array<{ item: TopicItem; iro: IRORating }> = [];
        topic.items.forEach((item) => {
            item.iros.forEach((iro) => {
                iros.push({item, iro});
            });
        });
        return iros.sort((a, b) => {
            const typeOrder = ["Chance", "Risiko", "Auswirkung"];
            const typeCompare = typeOrder.indexOf(a.iro.iro_type) - typeOrder.indexOf(b.iro.iro_type);
            if (typeCompare !== 0) return typeCompare;
            return a.iro.iro_name.localeCompare(b.iro.iro_name);
        });
    }, [topic]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
            <div className="topic-detail-overlay" onClick={onClose}>
                <div className="topic-detail-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <div>
                            <h2>
                                {topic.code} - {topic.name}
                            </h2>
                            <div>
                                {topic.chancesCount} {topic.chancesCount === 1 ? "Chance" : "Chancen"} · {topic.risksCount} {topic.risksCount === 1 ? "Risiko" : "Risiken"}
                                · {topic.impactsCount} {topic.impactsCount === 1 ? "Auswirkung" : "Auswirkungen"}
                            </div>
                        </div>
                        <button className="close-button" onClick={onClose}>
                            <FontAwesomeIcon icon={faTimes}/>
                        </button>
                    </div>

                    <div className="modal-content">
                        <IroTable iros={allIros}/>
                        {allIros.length === 0 && (
                                <div className="no-results">Keine IROs gefunden</div>
                        )}
                    </div>
                </div>
            </div>
    );
}