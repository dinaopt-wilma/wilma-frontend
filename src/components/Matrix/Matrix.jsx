'use client'
import React from 'react';
import dynamic from "next/dynamic";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function Matrix({ data, layout, config }) {
    return <Plot data={data} layout={layout} config={config} />;
}
