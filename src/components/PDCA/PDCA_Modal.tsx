'use client'

import "@/components/PDCA/PDCA_Modal.css"
import TextareaAutosize from "react-textarea-autosize"
import {PDCAPhase} from "@/types/pdca";

const sectorLabel: Record<PDCAPhase, string> = {
    [PDCAPhase.PLAN]: 'Plan',
    [PDCAPhase.DO]: 'Do',
    [PDCAPhase.CHECK]: 'Check',
    [PDCAPhase.ACT]: 'Act',
}

const sectorHelp: Record<PDCAPhase, string> = {
    [PDCAPhase.PLAN]: 'z.B. Problem identifizieren, IST-Analyse, Ziele formulieren, Maßnahmen festlegen',
    [PDCAPhase.DO]: 'z.B. Anfangen und durchführen, Art Pilotprojekt, Daten sammeln',
    [PDCAPhase.CHECK]: 'z.B. Soll-Ist-Vergleich, Fortschritte prüfen, Zielvorgaben kontrollieren',
    [PDCAPhase.ACT]: 'z.B. Verbesserungen umsetzen, Prozess reflektieren',
}

interface PDCAModalProps {
    sector: PDCAPhase
    text: string
    onTextChange: (text: string) => void
    onClose: () => void
    onSubmit: () => void
}

export default function PDCAModal({sector, text, onTextChange, onClose, onSubmit}: PDCAModalProps) {
    return (
            <div className="pdca-modal-backdrop" onClick={onSubmit}>
                <div className="pdca-modal" onClick={e => e.stopPropagation()}>
                    <h2>{sectorLabel[sector]}</h2>
                    <p>{sectorHelp[sector]}</p>
                    <TextareaAutosize
                            className="pdca-modal-textarea"
                            placeholder={`Text für ${sectorLabel[sector]} eingeben…`}
                            value={text}
                            onChange={e => onTextChange(e.target.value)}
                            autoFocus
                            onFocus={e => e.target.setSelectionRange(e.target.value.length, e.target.value.length)}
                            minRows={3}
                            maxRows={5}
                    />
                    <div className="pdca-modal-actions">
                        <button className="pdca-modal-btn--primary" onClick={onSubmit}>
                            Ok
                        </button>
                    </div>
                </div>
            </div>
    )
}