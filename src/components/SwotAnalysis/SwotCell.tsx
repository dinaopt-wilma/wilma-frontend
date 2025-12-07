import {SwotStrategyType, SwotAnalysisPoint} from "@/types/preparation/swotAnalysisPoint";
import "@/components/SwotAnalysis/SwotCell.css"
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React from "react";

interface SwotCellProps {
    items: SwotAnalysisPoint[],
    strategyType: SwotStrategyType,
    isEditing: boolean,
    onItemChange: (updatedItem: SwotAnalysisPoint, value: string) => void,
    onItemAdd: (strategyType: SwotStrategyType) => void,
    onItemDelete: any,
    onBlur: (item: SwotAnalysisPoint) => Promise<void>
}

export default function SwotCell(props: SwotCellProps) {

    if (props.isEditing) {
        return (
                <div className="swot-cell-container">
                    <div className={"swot-item-scroll"}>
                        {props.items.map((item, index) => (
                                <div className="edit-item-row" key={item.id ?? `edit-${index}`}>
                                    <input
                                            type="text"
                                            value={item.description}
                                            onChange={(e) => props.onItemChange(item, e.target.value)}
                                            onBlur={() => props.onBlur(item)}
                                            placeholder="Beschreibung..."
                                    />
                                    <button onClick={() => props.onItemDelete(item)}>
                                        <FontAwesomeIcon icon={faTrash}/>
                                    </button>
                                </div>
                        ))}
                    </div>

                    <button onClick={() => props.onItemAdd(props.strategyType)}>
                        <FontAwesomeIcon icon={faPlus}/>
                    </button>
                </div>
        );
    } else {
        return (
                <div className={"swot-cell-container"}>
                    <ul className="swot-item-list swot-item-scroll">
                        {props.items.length > 0 ? (props.items.map((swot) => (
                                        <li key={swot.id}>{swot.description}</li>
                                )))
                                : (<li className="swot-empty-cell">Keine Einträge</li>)
                        }
                    </ul>
                </div>

        );
    }
}