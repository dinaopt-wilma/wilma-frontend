import React from "react";
import {IRORating, TopicItem} from "@/types/topic_details";
import "./IROTable.css";

interface IroTableProps {
    iros: Array<{
        item: TopicItem;
        iro: IRORating;
    }>;
}

export const IroTable: React.FC<IroTableProps> = ({iros}) => {
    if (iros.length === 0) {
        return <div className="no-results">Keine IROs gefunden</div>;
    }

    return (
            <table className="iro-table">
                <thead>
                <tr>
                    <th>IRO</th>
                    <th>Typ</th>
                    <th>Art</th>
                    <th>Ausmaß</th>
                    <th>Umfang</th>
                    <th>Schweregrad</th>
                    <th>Unabänderlichkeit</th>
                    <th>Eintrittswahrscheinlichkeit</th>
                    <th>Bemerkungen</th>
                </tr>
                </thead>
                <tbody>
                {iros.map(({item, iro}, index) => (
                        <tr key={`${item.id}-${iro.rating.id}-${index}`}>
                            <td>{iro.iro_name}</td>

                            <td>
                                {iro.iro_type === "Auswirkung" &&
                                        (iro.rating.is_positive ? "Positive " : "Negative ")}
                                {iro.iro_type === "Auswirkung" && <br/>}
                                {iro.iro_type}
                            </td>

                            <td>
                                {iro.iro_type === "Auswirkung"
                                        ? iro.rating.is_reality
                                                ? "Tatsächlich"
                                                : "Potenziell"
                                        : "-"}
                            </td>

                            <td>{iro.rating.impact_extent ?? iro.rating.financial_impact ?? "-"}</td>
                            <td>{iro.rating.impact_scope ?? "-"}</td>
                            <td>{iro.rating.impact_severity ?? "-"}</td>
                            <td>{iro.rating.impact_immutability ?? "-"}</td>

                            <td>
                                {iro.rating.financial_probability ??
                                        iro.rating.impact_probability ??
                                        "-"}
                            </td>

                            <td>{iro.rating.comment ?? "-"}</td>
                        </tr>
                ))}
                </tbody>
            </table>
    );
};
