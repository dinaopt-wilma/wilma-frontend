'use client'
import React, {useEffect, useState} from "react";
import "@/app/(preparation)/strategy/strategy.css"
import {Header} from "@/components/Header/Header";
import {StrategyCategory} from "@/types/preparation/strategyCategory";
import {getStrategyCategories, updateStrategyPoint} from "@/api/preparation/strategy";
import {keycloak} from "@/auth/keycloak";
import {StrategyPoint} from "@/types/preparation/strategyPoint";

export default function Strategy() {

    const [strategyCategories, setStrategyCategories] = useState<StrategyCategory[]>();
    const [loading, setLoading] = useState<boolean>(false);

    const fetchData = async () => {
        setLoading(true);
        const res = await getStrategyCategories(keycloak.token ?? '');
        setStrategyCategories(res);

        setLoading(false);
    }

    useEffect(() => {
        fetchData();
    }, []);

    const onCheckboxChange = async (changedPoint: StrategyPoint) => {

        const updatedPoint = {
            ...changedPoint,
            is_done: !changedPoint.is_done
        };

        const res = await updateStrategyPoint(updatedPoint.category_id, updatedPoint.id, updatedPoint, keycloak.token ?? '');

        if (res) {
            setStrategyCategories(prevCategories => {
                if (!prevCategories) return [];

                return prevCategories.map(category => ({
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
            });
        }
    }

    if (!strategyCategories || loading) {
        return (
                <>
                    <Header area="Nachhaltigkeitsstrategie" step={5}/>
                    <div className={"loading-state"}>Loading</div>
                </>
        );
    }

    return (
            <div className={"strategy-page"}>
                <Header area="Nachhaltigkeitsstrategie" step={5}/>

                <div className={"strategy-container"}>
                    <h1 className={"title"}>Nachhaltigkeitsstrategie</h1>
                    <span className={"text-container"}>
                    Mit Hilfe einer Nachhaltigkeitsstrategie können Unternehmen einen langfristigen Beitrag definieren, wie das Unternehmen eine nachhaltige Entwicklung unterstützen kann und wie Sie sich hin-sichtlich der Nachhaltigkeit weiterentwickeln wollen. Sie legt unter anderem fest, welche Ziele verfolgt werden, wie diese erreicht werden sollen und wie Erfolge überprüft werden können.
                    </span>

                    <span className={"text-container"}>
                    <br/><br/>Die nachfolgenden Schritte stellen eine mögliche beispielhafte Vorgehensweise für die Erstellung einer Nachhaltigkeitsstrategie vor:
                    </span>

                    <div>
                        {
                            strategyCategories.map((category, index) => (
                                    <div key={category.id} className={"strategy-categories"}>
                                        <h3>{(index + 1) + ". " + category.name}</h3>

                                        {category.strategy_points?.map((point) => (
                                                <div key={point.id} className={"point"}>
                                                    <input className={"point-checkbox"} type={"checkbox"}
                                                           checked={point.is_done}
                                                           onChange={() => onCheckboxChange(point)}/>
                                                    <span className={"point-name"}>{point.name}:</span>
                                                    <span>{point.description}</span>

                                                    {point.sub_points ? point.sub_points.map((subpoint) => (
                                                            <div key={subpoint.id} className={"sub-point"}>
                                                                <input className={"point-checkbox"} type={"checkbox"}
                                                                       checked={subpoint.is_done}
                                                                       onChange={() => onCheckboxChange(subpoint)}/>
                                                                <span className={"point-name"}>{subpoint.name}:</span>
                                                                <span>{subpoint.description}</span>
                                                            </div>
                                                    )) : null}

                                                </div>

                                        ))}

                                    </div>
                            ))
                        }
                    </div>
                </div>
            </div>
    )
}