import React from "react";
import {Chapter} from "@/types/e-learning";
import Chapter1_1 from "@/components/E-Learning/Chapter1/Chapter1-1";
import Chapter1_2 from "@/components/E-Learning/Chapter1/Chapter1-2";
import Chapter1_3 from "@/components/E-Learning/Chapter1/Chapter1-3";
import Chapter1_4 from "@/components/E-Learning/Chapter1/Chapter1-4";
import Chapter2_1 from "@/components/E-Learning/Chapter2/Chapter2-1";
import Chapter2_2 from "@/components/E-Learning/Chapter2/Chapter2-2";
import Chapter2_3 from "@/components/E-Learning/Chapter2/Chapter2-3";
import Chapter2_4 from "@/components/E-Learning/Chapter2/Chapter2-4";
import Chapter2_5 from "@/components/E-Learning/Chapter2/Chapter2-5";
import Chapter3_1 from "@/components/E-Learning/Chapter3/Chapter3-1";
import Chapter3_2 from "@/components/E-Learning/Chapter3/Chapter3-2";
import Chapter3_3 from "@/components/E-Learning/Chapter3/Chapter3-3";
import Chapter3_4 from "@/components/E-Learning/Chapter3/Chapter3-4";
import Chapter3_5 from "@/components/E-Learning/Chapter3/Chapter3-5";
import Chapter4_1 from "@/components/E-Learning/Chapter4/Chapter4-1";
import Chapter4_2 from "@/components/E-Learning/Chapter4/Chapter4-2";
import Chapter4_3 from "@/components/E-Learning/Chapter4/Chapter4-3";
import Chapter5_1 from "@/components/E-Learning/Chapter5/Chapter5-1";

export const chaptersData: Chapter[] = [
    {
        id: "chap-1",
        title: "Einführung doppelte Wesentlichkeitsanalyse",
        pages: [
            {
                id: "page-1-1",
                title: "Was ist die doppelte Wesentlichkeitsanalyse?",
                content: (<Chapter1_1/>)
            },
            {
                id: "page-1-2",
                title: "Wie funktioniert die doppelte Wesentlichkeitsanalyse?",
                content: (<Chapter1_2/>)
            },
            {
                id: "page-1-3",
                title: "Warum wird eine doppelte Wesentlichkeitsanalyse durchgeführt?",
                content: (<Chapter1_3/>)
            },
            {
                id: "page-1-4",
                title: "Überblick Prozess doppelte Wesentlichkeitsanalyse ",
                content: (<Chapter1_4/>)
            }
        ]
    },
    {
        id: "chap-2",
        title: "Identifikation der wesentlichen Themen",
        pages: [
            {
                id: "page-2-1",
                title: "Identifikation der wesentlichen Themen",
                content: (<Chapter2_1/>)
            },
            {
                id: "page-2-2",
                title: "ESRS Themenschwerpunkte",
                content: (<Chapter2_2/>)
            },
            {
                id: "page-2-3",
                title: "VS (Voluntary Standard)",
                content: (<Chapter2_3/>)
            },
            {
                id: "page-2-4",
                title: "VS Basismodul Themenschwerpunkte",
                content: (<Chapter2_4/>)
            },
            {
                id: "page-2-5",
                title: "VS Umfassendes Modul Themenschwerpunkte",
                content: (<Chapter2_5/>)
            },
        ]
    },
    {
        id: "chap-3",
        title: "Formulierung und Bewertung von IROs",
        pages: [
            {
                id: "page-3-1",
                title: "Was sind IROs?",
                content: (<Chapter3_1/>)
            },
            {
                id: "page-3-2",
                title: "Formulierungshilfen für IROs",
                content: (<Chapter3_2/>)
            },
            {
                id: "page-3-3",
                title: "IRO Bewertung: Inside-Out ",
                content: (<Chapter3_3/>)
            },
            {
                id: "page-3-4",
                title: "IRO Bewertung: Outside-In ",
                content: (<Chapter3_4/>)
            },
            {
                id: "page-3-5",
                title: "Bewertungsschema",
                content: (<Chapter3_5/>)
            },
        ]
    },
    {
        id: "chap-4",
        title: "Wesentlichkeitsmatrix",
        pages: [
            {
                id: "page-4-1",
                title: "Anzeigen der Wesentlichkeitsmatrix",
                content: (<Chapter4_1/>)
            },
            {
                id: "page-4-2",
                title: "Beispiel Wesentlichkeitsmatrix",
                content: (<Chapter4_2/>)
            },
            {
                id: "page-4-3",
                title: "Schwellenwert ESRS",
                content: (<Chapter4_3/>)
            },
        ]
    },
    {
        id: "chap-5",
        title: "WILMA",
        pages: [
            {
                id: "page-5-1",
                title: "Wie kann WILMA den Prozess unterstützen?",
                content: (<Chapter5_1/>)
            },
        ]
    },
    {
        id: "chap-6",
        title: "Wissensüberprüfung",
        pages: []
    },
];