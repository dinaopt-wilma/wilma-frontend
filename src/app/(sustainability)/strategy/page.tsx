'use client'
import React, {useEffect, useState} from "react";
import "@/app/(sustainability)/strategy/styles.css"
import {StrategyCategory} from "@/types/preparation/strategyCategory";
import {getStrategyCategories, updateStrategyPoint} from "@/api/preparation/strategy";
import {keycloak} from "@/auth/keycloak";
import {StrategyPoint} from "@/types/preparation/strategyPoint";
import NavButtons from "@/components/NavButtons/NavButtons";

export default function Strategy() {
    const [strategyCategories, setStrategyCategories] = useState<StrategyCategory[]>();
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedCategory, setSelectedCategory] = useState<StrategyCategory>();

    useEffect(() => {
        getStrategyCategories(keycloak.token ?? '').then(setStrategyCategories).then(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (strategyCategories && !selectedCategory) {
            setSelectedCategory(strategyCategories[0]);
        }
    }, [strategyCategories]);

    const onCheckboxChange = async (changedPoint: StrategyPoint) => {
        const updatedPoint = {
            ...changedPoint,
            is_done: !changedPoint.is_done
        };

        const res = await updateStrategyPoint(updatedPoint.id, updatedPoint, keycloak.token ?? '');
        if (!res) return;

        setStrategyCategories(prevCategories => {
            if (!prevCategories) return [];

            const updatedCategories = prevCategories.map(category => ({
                ...category,
                strategy_points: category.strategy_points.map(point => {
                    if (point.id === changedPoint.id) {
                        return {...point, is_done: !point.is_done};
                    }

                    if (point.sub_points) {
                        return {
                            ...point,
                            sub_points: point.sub_points.map(subPoint => {
                                if (subPoint.id === changedPoint.id) {
                                    return {...subPoint, is_done: !subPoint.is_done};
                                }
                                return subPoint;
                            })
                        };
                    }
                    return point;
                }),
            }));

            const updatedSelected = updatedCategories.find(cat => cat.id === selectedCategory?.id);
            if (updatedSelected) {
                setSelectedCategory(updatedSelected);
            }

            return updatedCategories;
        });
    }

    if (!strategyCategories || loading) {
        return (
                <>
                    <div className={"loading-state"}>Loading...</div>
                </>
        );
    }

    const renderTapBodyItem = () => {
        return selectedCategory?.strategy_points?.map((point) => (
                <div key={point.id} className={"point"}>
                    <div className={"point-header"}>
                        <input className={"point-checkbox"} type={"checkbox"}
                               checked={point.is_done}
                               onChange={() => onCheckboxChange(point)}/>
                        <div className={"point-content"}>
                            <span className={"point-name"}>{point.name}: </span>
                            <span>{point.description}</span>
                        </div>
                    </div>

                    {point.sub_points && point.sub_points.map((subpoint) => (
                            <div key={subpoint.id} className={"sub-point"}>
                                <div className={"point-header"}>
                                    <input className={"point-checkbox"} type={"checkbox"}
                                           checked={subpoint.is_done}
                                           onChange={() => onCheckboxChange(subpoint)}/>
                                    <div className={"point-content"}>
                                        <span className={"point-name"}>{subpoint.name}: </span>
                                        <span>{subpoint.description}</span>
                                    </div>
                                </div>
                            </div>
                    ))}
                </div>
        ))
    }

    const renderWrapper = () => {
        return (
                <ul>
                    {
                        strategyCategories.map((category) => (
                                <li
                                        key={category.id}
                                        className={selectedCategory?.id === category.id ? "selected-category-item" : "category-item"}
                                        onClick={() => setSelectedCategory(category)}
                                >
                                    <div>{category.name}</div>
                                </li>
                        ))
                    }
                </ul>
        )
    }

    return (
            <div className={"strategy-page"}>
                <div className={"strategy-wrapper"}>
                    <div className={"strategy-sidebar"}>
                        {renderWrapper()}
                    </div>

                    <div className={"strategy-container"}>
                        <h1>Nachhaltigkeitsstrategie</h1>
                        <span className={"text-container"}>
                            Mit Hilfe einer Nachhaltigkeitsstrategie können Unternehmen einen langfristigen Beitrag definieren,
                            wie das Unternehmen eine nachhaltige Entwicklung unterstützen kann und wie Sie sich hinsichtlich
                            der Nachhaltigkeit weiterentwickeln wollen. Sie legt unter anderem fest, welche Ziele verfolgt
                            werden, wie diese erreicht werden sollen und wie Erfolge überprüft werden können.
                        </span>

                        <span className={"text-container"}>
                            <br/><br/>
                            Die nachfolgenden Schritte stellen eine mögliche beispielhafte Vorgehensweise für die
                            Erstellung einer Nachhaltigkeitsstrategie vor:
                        </span>

                        {renderTapBodyItem()}
                    </div>
                </div>


                <div className="nav-section">
                    <NavButtons prevUrl={"/results"} nextUrl={"/risk-management"}/>
                </div>
            </div>
    )
}