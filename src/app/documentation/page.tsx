'use client'

import React, {useEffect, useState} from "react";
import {fetchReportData, requestReportGeneration} from "@/api/report";
import {keycloak} from "@/auth/keycloak";
import "./styles.css";

type ReportStatus = 'idle' | 'generating' | 'ready' | 'error';

export default function Summary() {
    const [status, setStatus] = useState<ReportStatus>('idle');

    useEffect(() => {
        let mounted = true;

        async function initializeReport() {
            setStatus('generating');
            const result = await requestReportGeneration(keycloak.token ?? '');

            if (!mounted) return;
            setStatus(result === 200 ? 'ready' : 'error');
        }

        initializeReport();

        return () => { mounted = false; };
    }, []);

    async function downloadReport(format: string) {
        try {
            const result = await fetchReportData(format, keycloak.token ?? '');
            if (!result.success || !result.data) return;

            const {base64, contentType, filename} = result.data;

            const binaryString = atob(base64);
            const bytes = Uint8Array.from(binaryString, char => char.charCodeAt(0));
            const blob = new Blob([bytes], {type: contentType});

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            link.click();

            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading report:', error);
        }
    }

    const downloadButtons = ['docx', 'tex', 'md'].map(format => (
            <button
                    key={format}
                    className="download-btn"
                    onClick={() => downloadReport(format)}
            >
                .{format}
            </button>
    ));

    return (
            <div className="documentation-wrapper">
                <div className="documentation-items">
                    {status === 'generating' && (
                            <div className="text-center">
                                Dokumentation wird generiert...
                            </div>
                    )}

                    {status === 'error' && (
                            <div className="text-center">
                                Fehler beim Generieren der Dokumentation.
                            </div>
                    )}

                    {status === 'ready' && (
                            <div className="text-center flex flex-col mb-10">
                                Die Dokumentation steht zum Download bereit.
                                <div className="flex flex-row justify-center mt-5 gap-2">
                                    {downloadButtons}
                                </div>
                            </div>
                    )}
                </div>
            </div>
    );
}