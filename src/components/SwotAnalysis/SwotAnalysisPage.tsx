import "@/components/SwotAnalysis/SwotAnalysis.css"
import React, {useEffect, useState} from "react";
import {
    createSwotAnalysisPoint,
    deleteSwotAnalysisPoint,
    getAllSwotAnalysisPoints,
    updateSwotAnalysisPoint
} from "@/api/preparation/swotAnalysis";
import {keycloak} from "@/auth/keycloak";
import SwotCell from "@/components/SwotAnalysis/SwotCell";
import {SwotStrategyType, SwotAnalysisPoint} from "@/types/preparation/swotAnalysisPoint";

export default function SwotAnalysisPage() {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [items, setItems] = useState<SwotAnalysisPoint[]>();
    const [error, setError] = useState<string>();

    const token = keycloak.token ?? '';

    const fetchData = async () => {
        try {
            const resData = await getAllSwotAnalysisPoints(token);
            setItems(resData);
            setError(undefined);
        } catch (e) {
            setError("Error while fetching data.")
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    const handleDone = () => {
        setIsEditing(false);
    }

    const handleEditClick = () => {
        setIsEditing(true);
    }

    if (!items || error) {
        return (
                <div className="loading-state">
                    {error ? "" + {error} : "Lade SWOT-Analyse..."}
                </div>
        )
    }

    const getItemsForType = (type: SwotStrategyType) => {
        return items.filter(item => item.strategy_type === type);
    };

    const onItemChange = (updatedItem: SwotAnalysisPoint, value: string) => {
        const updatedItems = items.map((item) => {
            if (item.id === updatedItem.id) {
                return {...item, description: value}
            }

            return item;
        });

        setItems(updatedItems);
    };

    const onItemDelete = async (selected: SwotAnalysisPoint) => {
        if (!selected.id) {
            setError("Fehler beim löschen eines Punktes.")
            return;
        }

        await deleteSwotAnalysisPoint(selected.id, token).catch((err) => setError(err));
        const updatedItems = items.filter((item) => item.id !== selected.id);
        setItems(updatedItems);
    };

    const onItemAdd = async (strategyType: SwotStrategyType) => {
        const newItem: SwotAnalysisPoint = {
            description: "",
            strategy_type: strategyType
        }

        const resItem = await createSwotAnalysisPoint(newItem, token);

        if (resItem.id) {
            setItems((prev) => [...prev!, resItem])
        }
    };

    const onBlur = async (item: SwotAnalysisPoint) => {
        if (item.id) {
            const res = await updateSwotAnalysisPoint(item.id, item, token);
            if (!res) {
                setError("Fehler beim aktualisieren des Eintrages.")
            }
        }
    }

    return (
            <div className={"swot-container"}>
                <div className="swot-control">
                    <button className="control-button" onClick={isEditing ? handleDone : handleEditClick}>
                        {isEditing ? "Fertig" : "Bearbeiten"}
                    </button>
                </div>

                <div className="swot-table-wrapper">
                    <table className={"swot-table"}>
                        <thead>
                        <tr>
                            <th rowSpan={2} colSpan={2}>SWOT</th>
                            <th colSpan={2}>Unternehmensanalyse (Interne Analyse)</th>
                        </tr>
                        <tr>
                            <th>Stärken</th>
                            <th>Schwächen</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <th className={"vertical-header"} rowSpan={2}><span>Umfeldanalyse (Externe Analyse)</span>
                            </th>
                            <th className={"vertical-header"}><span>Chancen</span></th>
                            <td>
                                <SwotCell items={getItemsForType(SwotStrategyType.SO)}
                                          strategyType={SwotStrategyType.SO}
                                          isEditing={isEditing} onItemChange={onItemChange} onItemAdd={onItemAdd}
                                          onItemDelete={onItemDelete} onBlur={onBlur}/>
                            </td>
                            <td>
                                <SwotCell items={getItemsForType(SwotStrategyType.WO)}
                                          strategyType={SwotStrategyType.WO}
                                          isEditing={isEditing} onItemChange={onItemChange} onItemAdd={onItemAdd}
                                          onItemDelete={onItemDelete} onBlur={onBlur}/>
                            </td>
                        </tr>
                        <tr>
                            <th className={"vertical-header"}><span>Risiken</span></th>
                            <td>
                                <SwotCell items={getItemsForType(SwotStrategyType.ST)}
                                          strategyType={SwotStrategyType.ST}
                                          isEditing={isEditing} onItemChange={onItemChange} onItemAdd={onItemAdd}
                                          onItemDelete={onItemDelete} onBlur={onBlur}/>
                            </td>
                            <td>
                                <SwotCell items={getItemsForType(SwotStrategyType.WT)}
                                          strategyType={SwotStrategyType.WT}
                                          isEditing={isEditing} onItemChange={onItemChange} onItemAdd={onItemAdd}
                                          onItemDelete={onItemDelete} onBlur={onBlur}/>
                            </td>
                        </tr>
                        </tbody>

                    </table>
                </div>
            </div>
    );
}