import React from "react";
import "./AreaHeader.css";
import {getESGText} from "@/util/esg_text";

export type Area = 'E' | 'S' | 'G';

interface IAreaHeaderProps {
    area: string,
    setArea: (area: Area) => void
}

export default function AreaHeader({area, setArea}: IAreaHeaderProps) {
    return (
            <div className={"area-header"}>
                {["E", "S", "G"].map((a) =>
                        <button
                                className={area === a ? "active" : undefined}
                                onClick={() => setArea(a as Area)}
                                key={a}
                        >
                            {getESGText(a)}
                        </button>
                )}
            </div>
    )
}