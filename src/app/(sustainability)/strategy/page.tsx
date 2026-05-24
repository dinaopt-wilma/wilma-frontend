'use client'
import React, {useEffect, useState} from "react";
import "@/app/(sustainability)/strategy/styles.css"
import TextareaAutosize from "react-textarea-autosize";
import {StrategyCategory} from "@/types/preparation/strategyCategory";
import {getStrategyCategories, updateStrategyPoint, getSmartGoal, updateSmartGoal} from "@/api/preparation/strategy";
import {keycloak} from "@/auth/keycloak";
import {StrategyPoint} from "@/types/preparation/strategyPoint";
import {SmartGoal} from "@/types/preparation/smartGoal";
import NavButtons from "@/components/NavButtons/NavButtons";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import Pyramid from "@/components/Pyramid/Pyramid";
import BSC from "@/components/BalancedScorecard/BSC";

export default function Strategy() {
    const [strategyCategories, setStrategyCategories] = useState<StrategyCategory[]>();
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedCategory, setSelectedCategory] = useState<StrategyCategory>();
    const [editingSmartGoal, setEditingSmartGoal] = useState<SmartGoal>();

    useEffect(() => {
        Promise.all([
            getStrategyCategories(keycloak.token ?? ''),
            getSmartGoal(keycloak.token ?? '')
        ]).then(([categories, goal]) => {
            setStrategyCategories(categories);
            setEditingSmartGoal(goal);
            setLoading(false);
        });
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

    const handleSmartGoalChange = async (field: keyof SmartGoal, value: string) => {
        if (editingSmartGoal) {
            const updatedGoal = {
                ...editingSmartGoal,
                [field]: value
            };
            setEditingSmartGoal(updatedGoal);

            try {
                await updateSmartGoal(updatedGoal, keycloak.token ?? '');
            } catch (error) {
                console.error('Error saving smart goal:', error);
            }
        }
    }

    const renderSmartTable = () => {
        const smartData = [
            {title: "Spezifisch", question: "Was genau ist das Ziel?", field: "specific" as keyof SmartGoal},
            {title: "Messbar", question: "Wie wird der Erfolg bewertet?", field: "measurable" as keyof SmartGoal},
            {title: "Attraktiv", question: "Was ist die Motivation?", field: "attractive" as keyof SmartGoal},
            {
                title: "Realistisch",
                question: "Ist das Ziel innerhalb der Rahmenbedingungen umsetzbar?",
                field: "realistic" as keyof SmartGoal
            },
            {
                title: "Terminiert",
                question: "Bis wann genau muss das Ziel erreicht sein?",
                field: "time_bound" as keyof SmartGoal
            }
        ];

        return (
                <div className={"smart-goals-container"}>
                    <table className={"smart-goals-table"}>
                        <tbody>
                        {smartData.map((item) => (
                                <tr key={item.field} className={"smart-row"}>
                                    <td className={"smart-content"}>
                                        <div>
                                        <span className={"smart-title"}>
                                            <span className={"smart-title-initial"}>{item.title.charAt(0)}</span>
                                            {item.title.slice(1)}
                                        </span>
                                            <span className={"smart-question"}>{item.question}</span>
                                        </div>
                                        <TextareaAutosize
                                                className={"smart-textarea"}
                                                value={editingSmartGoal?.[item.field] ?? ''}
                                                onChange={(e) => handleSmartGoalChange(item.field, e.target.value)}
                                        />
                                    </td>
                                </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
        );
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

    const renderChecklistContent = () => {
        return (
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
        );
    }

    const tabs: TabItem[] = [
        {label: "Checkliste", item: renderChecklistContent()},
        {label: "Pyramide", item: <Pyramid/>},
        {label: "BSC", item: <BSC/>},
        {label: "SMART-Ziele", item: renderSmartTable()}
    ]

    return (
            <div className={"strategy-page"}>
                <TabMenu tabs={tabs}/>

                <div className="nav-section">
                    <NavButtons prevUrl={"/results"} nextUrl={"/risk-management"}/>
                </div>
            </div>
    )
}
