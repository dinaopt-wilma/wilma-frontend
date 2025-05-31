import Image from "next/image";
import React, {FC} from "react";

interface MainViewProps {
    currentBase: baseKPI[],
    currentChosen: chosenKPI[]
}

export const MainView: FC<MainViewProps> = (props) => {
    return (
            <div className={"flex flex-col items-center h-auto"}>
                <Image
                        src={"/images/wilma/multitask.png"}
                        alt={"Wilma thumbs up"}
                        width={250}
                        height={250}
                />

                <div>
                    <b>Mindestanforderung: <br/> </b>
                    {props.currentBase.filter((kpi) => {
                        if (kpi.KPIRating !== null && kpi.KPIRating.answer !== "")
                            return kpi;
                    }).length} von {props.currentBase.length} KPIs bewertet
                </div>
                <div>
                    <b>Wesentliche Themen: <br/> </b>
                    {props.currentChosen.filter((kpi) => {
                        if (kpi.KPIRating !== null && kpi.KPIRating.answer !== "")
                            return kpi;
                    }).length} von {props.currentChosen.length} KPIs bewertet
                </div>
            </div>
    )
}