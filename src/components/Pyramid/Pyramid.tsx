'use client'

import {useEffect, useRef, useState} from "react";
import "@/components/Pyramid/Pyramid.css"
import TextareaAutosize from "react-textarea-autosize";
import Modal from "@/components/Modal/Modal";
import type {Pyramid} from "@/types/sustainability/pyramid";
import {PyramidSection, translatePyramidSection} from "@/types/sustainability/pyramid";
import {getPyramid, updatePyramid} from "@/api/sustainability/pyramid";
import {keycloak} from "@/auth/keycloak";
import {useApiCall} from "@/hooks/useApiCall";

const sectionHelp: Record<PyramidSection, string> = {
    [PyramidSection.MISSION_STATEMENT]: "Setzt sich aus Mission (Warum existieren wir?), Vision (Wo wollen wir hin?) und Werten (Wie wollen wir zusammenarbeiten und handeln?) zusammen.",
    [PyramidSection.VISION]: 'Wozu gibt es uns? Wo wollen wir hin?',
    [PyramidSection.MISSION]: 'Wie wollen wir die Vision erreichen? Was treibt uns an? Was ist der Kern dessen, was wir jeden Tag tun? Warum existieren wir?',
    [PyramidSection.VALUES]: 'Wie arbeiten wir zusammen?',
    [PyramidSection.STRATEGY]: 'Wie wollen wir es erreichen? Wie setzen wir Vision und Mission um?',
    [PyramidSection.OPERATIONAL_GOALS]: 'Welche konkreten Ziele verfolgen wir? Wie machen wir es messbar? Was tun wir dafür morgen und in der nächsten Zeit?',
    [PyramidSection.ACTION_PLANS]: 'Welche Maßnahmen ergreifen wir, um die Ziele zu erreichen?',
}

export default function Pyramid() {
    const svgRef = useRef<SVGSVGElement>(null)
    const [svgWidth, setSvgWidth] = useState<number | undefined>(undefined)
    const [entries, setEntries] = useState<Pyramid[]>([])
    const [modal, setModal] = useState<{ open: boolean; section: PyramidSection | null; text: string }>({
        open: false,
        section: null,
        text: '',
    })
    const [error, setError] = useState<string | null>(null)
    const call = useApiCall();

    useEffect(() => {
        call(() => getPyramid(keycloak.token ?? ''), 'Pyramide laden').then(res => {
            if (res.ok) {
                setEntries(res.data);
            }
        });
    }, [call]);

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const observer = new ResizeObserver(() => setSvgWidth(svg.getBoundingClientRect().width));
        observer.observe(svg);
        return () => observer.disconnect();
    }, []);

    function openModal(section: PyramidSection) {
        const existing = entries.find(e => e.section === section);
        setModal({open: true, section, text: existing?.text ?? ''});
    }

    function closeModal() {
        setModal(m => ({...m, open: false}));
    }

    async function handleSubmit() {
        if (!modal.section) return;
        const existing = entries.find(e => e.section === modal.section);
        if (!existing) {
            closeModal();
            setError('Eintrag wurde nicht gefunden.');
            return;
        }
        const updated: Pyramid = {...existing, text: modal.text};
        const res = await call(() => updatePyramid(updated, keycloak.token ?? ''), 'Pyramide speichern');
        if (!res.ok) {
            closeModal();
            return;
        }
        setEntries(prev => prev.map(e => e.section === modal.section ? res.data : e));
        closeModal();
    }

    return (
            <>
                <div className="pyramid-wrapper">
                    {error && <p className="pyramid-error">{error}</p>}
                    <div className="pyramid-statement" style={{width: svgWidth}}
                         onClick={() => openModal(PyramidSection.MISSION_STATEMENT)}>
                        <h2>Leitbild</h2>
                    </div>

                    <svg
                            ref={svgRef}
                            style={{display: 'block'}}
                            viewBox="0 0 3327 2324"
                            xmlns="http://www.w3.org/2000/svg"
                            xmlSpace="preserve"
                            overflow="hidden"
                    >
                        <g transform="translate(-537 -128)">
                            <path d="M1963.5 448.5 2200.5 132.5 2200.5 132.5 2437.5 448.5Z" stroke="#FFFFFF"
                                  strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>

                            <g style={{cursor: 'pointer'}} onClick={() => openModal(PyramidSection.VISION)}>
                                <path d="M1726.5 764.499 1963.5 448.5 2437.5 448.5 2674.5 764.499Z" stroke="#FFFFFF"
                                      strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>
                                <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif"
                                      fontWeight="400"
                                      fontSize="229" transform="matrix(1 0 0 1 1916.96 670)">Vision
                                </text>
                            </g>
                            <g style={{cursor: 'pointer'}} onClick={() => openModal(PyramidSection.MISSION)}>
                                <path d="M1489.5 1080.5 1726.5 764.5 2674.5 764.5 2911.5 1080.5Z" stroke="#FFFFFF"
                                      strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>
                                <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif"
                                      fontWeight="400"
                                      fontSize="229" transform="matrix(1 0 0 1 1839.19 986)">Mission
                                </text>
                            </g>
                            <g style={{cursor: 'pointer'}} onClick={() => openModal(PyramidSection.VALUES)}>
                                <path d="M1253.5 1395.5 1489.75 1080.5 2911.25 1080.5 3147.5 1395.5Z" stroke="#FFFFFF"
                                      strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>
                                <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif"
                                      fontWeight="400"
                                      fontSize="229" transform="matrix(1 0 0 1 1911.12 1302)">Werte
                                </text>
                            </g>
                            <g style={{cursor: 'pointer'}} onClick={() => openModal(PyramidSection.STRATEGY)}>
                                <path d="M1016.5 1711.5 1253.5 1395.5 3147.5 1395.5 3384.5 1711.5Z" stroke="#FFFFFF"
                                      strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>
                                <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif"
                                      fontWeight="400"
                                      fontSize="229" transform="matrix(1 0 0 1 1786.12 1617)">Strategie
                                </text>
                            </g>
                            <g style={{cursor: 'pointer'}} onClick={() => openModal(PyramidSection.OPERATIONAL_GOALS)}>
                                <path d="M779.5 2027.5 1016.5 1711.5 3384.5 1711.5 3621.5 2027.5Z" stroke="#FFFFFF"
                                      strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>
                                <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif"
                                      fontWeight="400"
                                      fontSize="229" transform="matrix(1 0 0 1 1496.97 1933)">Operative Ziele
                                </text>
                            </g>
                            <g style={{cursor: 'pointer'}} onClick={() => openModal(PyramidSection.ACTION_PLANS)}>
                                <path d="M542.5 2343.5 779.501 2027.5 3621.5 2027.5 3858.5 2343.5Z" stroke="#FFFFFF"
                                      strokeWidth="4.58333" strokeMiterlimit="8" fill="#71B127" fillRule="evenodd"/>
                                <text fill="#FFFFFF" fontFamily="Calibri,Calibri_MSFontService,sans-serif"
                                      fontWeight="400"
                                      fontSize="229" transform="matrix(1 0 0 1 1344.08 2249)">Maßnahmenpläne
                                </text>
                            </g>
                        </g>
                    </svg>
                    <p><em>Klicken Sie auf eine Pyramidenebene, um weitere Informationen zu erhalten!</em></p>
                </div>

                <Modal
                        isOpen={modal.open}
                        title={modal.section ? translatePyramidSection(modal.section) : ""}
                        onClose={handleSubmit}
                >
                    {modal.section && (
                            <>
                                <p>{sectionHelp[modal.section]}</p>
                                <TextareaAutosize
                                        className="pyramid-modal-textarea"
                                        placeholder={`Text für ${translatePyramidSection(modal.section)} eingeben…`}
                                        value={modal.text}
                                        onChange={e => setModal(m => ({...m, text: e.target.value}))}
                                        autoFocus
                                        onFocus={e => e.target.setSelectionRange(e.target.value.length, e.target.value.length)}
                                        minRows={3}
                                        maxRows={5}
                                />
                                <div className="pyramid-modal-actions ">
                                    <button className="pyramid-modal-btn" onClick={handleSubmit}>
                                        Ok
                                    </button>
                                </div>
                            </>
                    )}
                </Modal>
            </>
    );
}