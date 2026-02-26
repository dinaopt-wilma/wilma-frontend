import React from "react";

export function getESGText(area: string): React.ReactElement {
    switch (area) {
        case "E":
            return <><b>E</b>nvironment (<b>E</b>)</>;
        case "S":
            return <><b>S</b>ocial (<b>S</b>)</>;
        case "G":
            return <><b>G</b>overnance (<b>G</b>)</>;
    }
    return <></>;
}