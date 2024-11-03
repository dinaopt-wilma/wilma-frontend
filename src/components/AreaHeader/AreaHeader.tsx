import React from "react";
import "./AreaHeader.css";

export type Area = 'E' | 'S' | 'G';

interface IAreaHeaderProps {
    area: string,
    setArea: (area: Area) => void
}

export default function AreaHeader({area, setArea}: IAreaHeaderProps) {
    return (
            <div className={"area-header"}>
                <button
                        className={area === 'E' ? "active" : undefined}
                        onClick={() => setArea('E')}
                        style={{width: "200px"}}
                >
                    <b>E</b>nvironment (<b>E</b>)
                </button>
                <button
                        className={area === 'S' ? "active" : undefined}
                        onClick={() => setArea('S')}
                        style={{width: "200px"}}
                >
                    <b>S</b>ocial (<b>S</b>)
                </button>
                <button
                        className={area === 'G' ? "active" : undefined}
                        onClick={() => setArea('G')}
                        style={{width: "200px"}}
                >
                    <b>G</b>overnance (<b>G</b>)
                </button>
            </div>
    )
}