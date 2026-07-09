"use client"

import "@/components/BalancedScorecard/BSC.css"
import {useCallback, useMemo, useState} from "react";
import Modal from "@/components/Modal/Modal";
import GenericEditTable, {ApiFunctions, ColumnDefinition} from "@/components/GenericEditTable/GenericEditTable";
import {BalancedScorecard, BSCPerspective} from "@/types/sustainability/bsc";
import {createBSC, deleteBSC, getAllBSC, updateBSC} from "@/api/sustainability/bsc";

const perspectiveLabel: Record<BSCPerspective, string> = {
    [BSCPerspective.CUSTOMER]: "Kundenperspektive",
    [BSCPerspective.FINANCE]: "Finanzperspektive",
    [BSCPerspective.PROCESS]: "Prozessperspektive",
    [BSCPerspective.EMPLOYEE]: "Potenzialperspektive",
};

const perspectiveHelp: Record<BSCPerspective, string> = {
    [BSCPerspective.CUSTOMER]: "Wie sehen uns unsere Kunden?, Beispiele: Kundenzufriedenheit mit " +
            "Nachhaltigkeitsthemen, Marktanteil „grüner Produkte“, Image etc.",
    [BSCPerspective.FINANCE]: "Sind wir profitabel?, Beispiele: Kostenersparnis durch Energieeffizienz, " +
            "Umsatzanteil nachhaltiger Produkte, Investition in „grüne Projekte“ etc.",
    [BSCPerspective.PROCESS]: "Wie gut beherrschen wir unserer wichtigsten Prozesse? Sind wir effizient?, " +
            "Beispiele: Abfallreduzierung, Ressourcenproduktivität, Lieferkettentransparenz etc.",
    [BSCPerspective.EMPLOYEE]: "Wie setzen wir unsere internen Potenziale um? Wie können wir uns verbessern " +
            "und wachsen?, Beispiel: Mitarbeiterzufriedenheit, Mitarbeiterengagement für Nachhaltigkeit, " +
            "Förderung Nachhaltigkeitskultur etc. ",
};

const bscColumns: ColumnDefinition<BalancedScorecard>[] = [
    {key: "goal", header: "Ziel", type: "string", placeholder: "Ziel eingeben…"},
    {key: "indicator", header: "Kennzahl", type: "string", placeholder: "Kennzahl eingeben…"},
    {key: "requirement", header: "Zielwert", type: "string", placeholder: "Zielwert eingeben…"},
    {key: "action", header: "Maßnahme", type: "string", placeholder: "Maßnahme eingeben…"},
];

export default function BSC() {
    const [openPerspective, setOpenPerspective] = useState<BSCPerspective | null>(null);

    const bscApi = useMemo((): ApiFunctions<BalancedScorecard> => ({
        getAll: async (token) => {
            const res = await getAllBSC(token);
            if (!res.ok) return res;
            return {ok: true, data: res.data.filter(item => item.perspective === openPerspective!)};
        },
        create: createBSC,
        update: updateBSC,
        delete: deleteBSC,
    }), [openPerspective]);

    const newBscItemFactory = useCallback((): BalancedScorecard => ({
        perspective: openPerspective!,
        goal: "",
        indicator: "",
        requirement: "",
        action: "",
    }), [openPerspective]);

    return (
            <>
                <div className={"bsc-wrapper"}>

                    <p>Mit Hilfe der Sustainability Balanced Scorecard werden Vision und Strategie in konkrete, messbare
                        Ziele und Maßnahmen mit Nachhaltigkeitsfokus übersetzt.</p>

                    <svg
                            style={{display: "block", width: "100%", height: "auto"}}
                            viewBox="344 0 3712 2475"
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            xmlSpace="preserve"
                            overflow="hidden"
                    >
                        <rect x="1810" y="978" width="780" height="519" fill="#71B127"/>
                        <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                              fontSize="73" transform="matrix(1 0 0 1 2109.42 1178)">Vision
                        </text>
                        <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                              fontSize="73" transform="matrix(1 0 0 1 2142.21 1258)">und
                        </text>
                        <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                              fontSize="73" transform="matrix(1 0 0 1 2067.58 1339)">Strategie
                        </text>

                        <path d="M2133.4 877 2133.4 747 2089 747 2200 636 2311 747 2266.6 747 2266.6 877Z"
                              fill="#75757D" fillRule="evenodd"/>
                        <path d="M2690 1171.2 2820.5 1171.2 2820.5 1127 2931 1237.5 2820.5 1348 2820.5 1303.8 2690 1303.8Z"
                              fill="#75757D" fillRule="evenodd"/>
                        <path d="M2266.6 1598 2266.6 1728 2311 1728 2200 1839 2089 1728 2133.4 1728 2133.4 1598Z"
                              fill="#75757D" fillRule="evenodd"/>
                        <path d="M1710 1303.8 1578.5 1303.8 1578.5 1348 1468 1237.5 1578.5 1127 1578.5 1171.2 1710 1171.2Z"
                              fill="#75757D" fillRule="evenodd"/>

                        <g style={{cursor: "pointer"}} onClick={() => setOpenPerspective(BSCPerspective.FINANCE)}>
                            <rect x="1875" y="132" width="650" height="390" fill="#71B127"/>
                            <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="65" transform="matrix(1 0 0 1 1931.04 347)">Finanzperspektive
                            </text>
                        </g>

                        <g style={{cursor: "pointer"}} onClick={() => setOpenPerspective(BSCPerspective.PROCESS)}>
                            <rect x="3045" y="1043" width="651" height="389" fill="#71B127"/>
                            <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="65" transform="matrix(1 0 0 1 3086.48 1258)">Prozessperspektive
                            </text>
                        </g>

                        <g style={{cursor: "pointer"}} onClick={() => setOpenPerspective(BSCPerspective.EMPLOYEE)}>
                            <rect x="1875" y="1953" width="650" height="390" fill="#71B127"/>
                            <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="65" transform="matrix(1 0 0 1 1891.05 2169)">Potenzialperspektive
                            </text>
                        </g>

                        <g style={{cursor: "pointer"}} onClick={() => setOpenPerspective(BSCPerspective.CUSTOMER)}>
                            <rect x="704" y="1043" width="650" height="389" fill="#71B127"/>
                            <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="65" transform="matrix(1 0 0 1 742.111 1258)">Kundenperspektive
                            </text>
                        </g>
                    </svg>

                    <p><em>Klicken Sie auf eine Perspektive, um weitere Informationen zu erhalten!</em></p>
                </div>

                {openPerspective && (
                        <Modal
                                isOpen={true}
                                onClose={() => setOpenPerspective(null)}
                                title={perspectiveLabel[openPerspective]}
                                help={perspectiveHelp[openPerspective]}
                        >
                            <div className="bsc-table-wrapper">
                                <GenericEditTable<BalancedScorecard>
                                        key={openPerspective}
                                        title=""
                                        columns={bscColumns}
                                        api={bscApi}
                                        newItemFactory={newBscItemFactory}
                                />
                            </div>
                        </Modal>
                )}
            </>
    );
}