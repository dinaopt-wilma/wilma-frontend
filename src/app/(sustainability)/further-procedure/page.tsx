import React from "react";
import "@/app/(sustainability)/further-procedure/styles.css"
import NavButtons from "@/components/NavButtons/NavButtons";
import TabMenu, {TabItem} from "@/components/TabMenu/TabMenu";
import FurtherProcedureComponent from "@/components/FurtherProcedure/FurtherProcedure";
import OutlookKPIs from "@/components/OutlookKPIs/OutlookKPIs";

export default function FurtherProcedure() {

    const tabs: TabItem[] = [
        {
            label: "Ausblick KPIs",
            item: <OutlookKPIs/>
        },
        {
            label: "Weiteres Vorgehen",
            item: <FurtherProcedureComponent/>
        }
    ]
    return (
            <div className={"further-procedure-page"}>

                <div className="further-management-main">
                    <TabMenu tabs={tabs}/>
                </div>

                <div className="nav-section">
                    <NavButtons prevUrl={"/management-system"} nextUrl={"/"} disableNext={true}/>
                </div>
            </div>
    )
}