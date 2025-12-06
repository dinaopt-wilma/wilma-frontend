import React, {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown} from "@fortawesome/free-solid-svg-icons/faAngleDown";
import {faAngleUp} from "@fortawesome/free-solid-svg-icons/faAngleUp";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons/faAngleLeft";
import {faAngleRight} from "@fortawesome/free-solid-svg-icons/faAngleRight";
import {MAYBE} from "@/constants/topic_status";
import {ListItem} from "../ListItem";
import "./ListContainer.css";
import "./TopicTree.css";
import {full_topic} from "@/types/topic";

type ListContainerProps = {
    topics: full_topic[];
    areaString: string;
    header: React.ReactElement<any>;
    var: boolean;
    setVar: (value: boolean) => void;
    updateTopic: (item: full_topic, status: number | null, comment: string, supplyChain: string) => void;
};

const ITEMS_PER_PAGE = 5;

export const ListContainer: React.FC<ListContainerProps> = ({
                                                                topics,
                                                                areaString,
                                                                header,
                                                                var: isExpanded,
                                                                setVar,
                                                                updateTopic
                                                            }) => {
    const [page, setPage] = useState(0);

    const filteredTopics = topics.filter(
            (item) =>
                    item.Topic.code.startsWith(areaString) &&
                    (item.status === null || item.status === MAYBE)
    );

    const totalPages = Math.ceil(filteredTopics.length / ITEMS_PER_PAGE);

    const paginatedTopics = filteredTopics.slice(
            page * ITEMS_PER_PAGE,
            (page + 1) * ITEMS_PER_PAGE
    );

    const handlePreviousPage = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    return (
            <div className="list-wrapper">
                <div className="list-header">
                    {
                        page > 0 ? (
                                <button
                                        onClick={handlePreviousPage}
                                        className="w-[30px] flex justify-center"
                                >
                                    <FontAwesomeIcon icon={faAngleLeft}/>
                                </button>
                        ) : (
                                <div className="w-[30px]"/>
                        )
                    }

                    <div className="mr-[30px]">
                        <div className="flex flex-row text-center items-center gap-2">
                            <button onClick={() => setVar(!isExpanded)}>
                                <FontAwesomeIcon icon={isExpanded ? faAngleDown : faAngleUp}/>
                            </button>
                            {header}
                        </div>
                    </div>

                    {
                        page < totalPages - 1 ? (
                                <button
                                        onClick={handleNextPage}
                                        className="w-[30px] flex justify-center"
                                >
                                    <FontAwesomeIcon icon={faAngleRight}/>
                                </button>
                        ) : (
                                <div className="w-[30px]"/>
                        )
                    }
                </div>

                {
                        isExpanded && (
                                <div className="list">
                                    <ul>
                                        {
                                            paginatedTopics.map((item) => (
                                                    <ListItem
                                                            key={item.id}
                                                            item={item}
                                                            updateTopic={updateTopic}
                                                            showMaybe={false}
                                                    />
                                            ))
                                        }
                                    </ul>
                                </div>
                        )
                }
            </div>
    );
};
