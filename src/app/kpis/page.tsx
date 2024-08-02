'use client'
import React from "react";
import Image from "next/image";

export default function KPI_Home() {


    return (
        <div className="flex flex-col items-center mt-[10vh] h-[90vh]">
            <Image
                src={"/images/wilma/multitask.png"}
                alt={"Wilma thumbs up"}
                width={250}
                height={250}
            />
        </div>
    );
}
