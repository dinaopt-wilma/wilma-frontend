'use client'

import "./KPIFooter.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import React from "react";
import {faAngleLeft} from "@fortawesome/free-solid-svg-icons/faAngleLeft";
import {faAngleRight} from "@fortawesome/free-solid-svg-icons/faAngleRight";
import {ProgressBar} from "@/components/KPI-Footer/ProgressBar/PorgressBar";

export const KPIFooter = () => {
    return(
        <div className={"kpi-footer"}>
            <button onClick={() => console.log("clicked")}>
                <FontAwesomeIcon
                    icon={faAngleLeft}
                    size="2x"
                />
            </button>

            <ProgressBar />

            <button onClick={() => console.log("clicked")}>
                <FontAwesomeIcon
                    icon={faAngleRight}
                    size="2x"
                />
            </button>
        </div>
    )
}