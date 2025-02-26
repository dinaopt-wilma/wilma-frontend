import NavButtons from "@/components/NavButtons/NavButtons";
import React from "react";

export default function Summary() {
    return (
            <>
                <div className={"text-center"}>
                    Coming at some point!
                </div>

                <div className={"mt-5"}>
                    <NavButtons currProg={0} totalProg={1} prevUrl={"/kpis"} nextUrl={"/"}/>
                </div>
            </>
    )
}