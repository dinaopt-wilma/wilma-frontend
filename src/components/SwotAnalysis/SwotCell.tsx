import {SwotStrategyType, SwotAnalysisPoint} from "@/types/preparation/swotAnalysisPoint";
import "@/components/SwotAnalysis/SwotCell.css"
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React from "react";
import {Help} from "@/components/Help/Help";

const swotHelpTexts: Record<SwotStrategyType, React.ReactElement> = {
    [SwotStrategyType.SO]: <><strong>SO-Strategie „Ausbauen"</strong><br/>Aus welchen Stärken ergeben sich neue
        Chancen?</>,
    [SwotStrategyType.WO]: <><strong>WO-Strategie „Aufholen"</strong><br/>An welchen Schwächen arbeiten, um Chancen zu
        nutzen?</>,
    [SwotStrategyType.ST]: <><strong>ST-Strategie „Absichern"</strong><br/>Welche Stärken minimieren Risiken?</>,
    [SwotStrategyType.WT]: <><strong>WT-Strategie „Vermeiden"</strong><br/>Welche Schwächen können reduziert werden, um
        Risiken zu entgehen?</>,
};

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
    const helpText = swotHelpTexts[props.strategyType];

    if (props.isEditing) {
        return (
                <div className="swot-cell-container">
                    <div className={"swot-item-scroll"}>
                        {props.items.length === 0
                                ? <p className="swot-empty-cell">{helpText}</p>
                                : props.items.map((item, index) => (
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
                                ))
                        }
                    </div>

                    <div className="swot-cell-actions">
                        <button className="swot-add-btn" onClick={() => props.onItemAdd(props.strategyType)}>
                            <FontAwesomeIcon icon={faPlus}/>
                        </button>
                        <Help message={helpText}/>
                    </div>
                </div>
        );
    } else {
        return (
                <div className={"swot-cell-container"}>
                    <ul className="swot-item-list swot-item-scroll">
                        {props.items.length > 0 ? (props.items.map((swot) => (
                                        <li key={swot.id}>{swot.description}</li>
                                )))
                                : (<li className="swot-empty-cell">{helpText}</li>)
                        }
                    </ul>
                </div>
        );
    }
}