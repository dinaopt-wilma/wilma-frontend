'use client'

import "@/components/PDCA/PDCA.css"
import {useState} from "react";
import Modal from "@/components/Modal/Modal";
import TextareaAutosize from "react-textarea-autosize";
import {PDCAEntry, PDCAPhase} from "@/types/pdca";
import {getPDCA, updatePDCA} from "@/api/sustainability/pdca";
import {keycloak} from "@/auth/keycloak";
import {Help} from "@/components/Help/Help";
import {useApiCall} from "@/hooks/useApiCall";
import {useToast} from "@/providers/ToastProvider";
import {useAsyncData} from "@/hooks/useAsyncData";
import {DataState} from "@/components/DataState/DataState";

const phaseLabel: Record<PDCAPhase, string> = {
    [PDCAPhase.PLAN]: 'Plan',
    [PDCAPhase.DO]: 'Do',
    [PDCAPhase.CHECK]: 'Check',
    [PDCAPhase.ACT]: 'Act',
}

const phaseHelp: Record<PDCAPhase, string> = {
    [PDCAPhase.PLAN]: 'z.B. Problem identifizieren, IST-Analyse, Ziele formulieren, Maßnahmen festlegen',
    [PDCAPhase.DO]: 'z.B. Anfangen und durchführen, Art Pilotprojekt, Daten sammeln',
    [PDCAPhase.CHECK]: 'z.B. Soll-Ist-Vergleich, Fortschritte prüfen, Zielvorgaben kontrollieren',
    [PDCAPhase.ACT]: 'z.B. Verbesserungen umsetzen, Prozess reflektieren',
}

export default function PDCA() {
    const [modal, setModal] = useState<{ open: boolean; phase: PDCAPhase | null; text: string }>({
        open: false,
        phase: null,
        text: '',
    })
    const call = useApiCall();
    const {showError} = useToast();
    const {status, data: entries, setData: setEntries, reload} = useAsyncData(() => getPDCA(keycloak.token ?? ''));

    function openModal(phase: PDCAPhase) {
        const existing = entries?.find(e => e.sector === phase);
        setModal({open: true, phase: phase, text: existing?.text ?? ''});
    }

    function closeModal() {
        setModal(m => ({...m, open: false}));
    }

    async function handleSubmit() {
        if (!modal.phase) return;
        const existing = entries?.find(e => e.sector === modal.phase);
        if (!existing) {
            showError('Speichern nicht möglich – Eintrag nicht gefunden.');
            return;
        }
        const entry: PDCAEntry = {...existing, text: modal.text};

        const res = await call(() => updatePDCA(entry, keycloak.token ?? ''), 'PDCA speichern');
        if (!res.ok) return;
        setEntries(prev => (prev ?? []).map(e => e.sector === modal.phase ? res.data : e));
        closeModal();
    }

    if (status !== 'ready' || !entries) {
        return <DataState status={status} onRetry={reload}>{null}</DataState>;
    }

    return (
            <>
                <div className={"pdca-text"}>
                    <h2>
                        PDCA-Zyklus
                        <Help message={"Der Plan-Do-Check-Act-Zyklus ist ein Werkzeug zur kontinuierlichen " +
                                "Verbesserung von Produkten, Prozessen oder Dienstleistungen."}/>
                    </h2>
                    <br/>
                    <p>Klicken Sie auf einen Bereich, um Ihre Gedanken festzuhalten.</p>
                </div>
                <svg
                        style={{display: 'block', width: '100%', height: 'auto'}}
                        viewBox="0 0 2770 1851"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlSpace="preserve"
                        overflow="hidden"
                >
                    <g transform="translate(-815 -283)">
                        <g style={{cursor: 'pointer'}} onClick={() => openModal(PDCAPhase.PLAN)}>
                            <path fill="#55851f"
                                  d="M2219.5 398C2648.9 398 2997 746.099 2997 1175.5L2219.5 1175.5Z"
                                  fillRule="evenodd"/>
                            <text fill="#FFFFFF" fontFamily="Aptos,Aptos_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="188" transform="matrix(1 0 0 1 2374.04 984)">Plan
                            </text>
                        </g>
                        <g style={{cursor: 'pointer'}} onClick={() => openModal(PDCAPhase.DO)}>
                            <path fill="#55851f"
                                  d="M2997 1227.5C2997 1656.9 2648.9 2005 2219.5 2005L2219.5 1227.5Z"
                                  fillRule="evenodd"/>
                            <text fill="#FFFFFF" fontFamily="Aptos,Aptos_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="188" transform="matrix(1 0 0 1 2438.14 1521)">Do
                            </text>
                        </g>
                        <g style={{cursor: 'pointer'}} onClick={() => openModal(PDCAPhase.CHECK)}>
                            <path fill="#55851f"
                                  d="M2167.5 2005C1738.1 2005 1390 1656.9 1390 1227.5L2167.5 1227.5Z"
                                  fillRule="evenodd"/>
                            <text fill="#FFFFFF" fontFamily="Aptos,Aptos_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="188" transform="matrix(1 0 0 1 1571.17 1521)">Check
                            </text>
                        </g>
                        <g style={{cursor: 'pointer'}} onClick={() => openModal(PDCAPhase.ACT)}>
                            <path fill="#55851f"
                                  d="M1390 1175.5C1390 746.099 1738.1 398 2167.5 398L2167.5 1175.5Z"
                                  fillRule="evenodd"/>
                            <text fill="#FFFFFF" fontFamily="Aptos,Aptos_MSFontService,sans-serif" fontWeight="400"
                                  fontSize="188" transform="matrix(1 0 0 1 1697.51 984)">Act
                            </text>
                        </g>
                        <path fill="#71b127"
                              d="M2219.5 361.216C2640.84 361.216 2992.59 682.633 3030.48 1102.26L3089.51 1102.26 2989.37 1175.5 2882.24 1102.26 2941.24 1102.26C2903.66 731.867 2591.8 450.049 2219.5 450.049Z"
                              fillRule="evenodd"/>
                        <path fill="#71b127"
                              d="M3033.78 1227.5C3033.78 1648.84 2712.37 2000.59 2292.74 2038.48L2292.74 2097.51 2219.5 1997.37 2292.74 1890.24 2292.74 1949.24C2663.13 1911.66 2944.95 1599.8 2944.95 1227.5Z"
                              fillRule="evenodd"/>
                        <path fill="#71b127"
                              d="M2167.5 2041.79C1746.16 2041.79 1394.41 1720.37 1356.52 1300.74L1297.49 1300.74 1397.63 1227.5 1504.76 1300.74 1445.76 1300.74C1483.34 1671.13 1795.2 1952.95 2167.5 1952.95Z"
                              fillRule="evenodd"/>
                        <path fill="#71b127"
                              d="M1353.22 1175.5C1353.22 754.163 1674.63 402.411 2094.26 364.516L2094.26 305.491 2167.5 405.632 2094.26 512.756 2094.26 453.757C1723.87 491.342 1442.05 803.205 1442.05 1175.5Z"
                              fillRule="evenodd"/>
                    </g>
                </svg>

                {modal.phase && (
                        <Modal isOpen={modal.open} onClose={closeModal} title={phaseLabel[modal.phase]}>
                            <p>{phaseHelp[modal.phase]}</p>
                            <TextareaAutosize
                                    className="pdca-modal-textarea"
                                    placeholder={`Text für ${phaseLabel[modal.phase]} eingeben…`}
                                    value={modal.text}
                                    onChange={e => setModal(m => ({...m, text: e.target.value}))}
                                    autoFocus
                                    onFocus={e => e.target.setSelectionRange(e.target.value.length, e.target.value.length)}
                                    minRows={3}
                                    maxRows={5}
                            />
                            <div className="pdca-modal-actions">
                                <button className="pdca-modal-btn" onClick={handleSubmit}>
                                    Ok
                                </button>
                            </div>
                        </Modal>
                )}
            </>
    )
}