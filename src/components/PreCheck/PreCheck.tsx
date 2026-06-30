'use client';
import React, {useEffect, useState} from 'react';
import {keycloak} from '@/auth/keycloak';
import {getPreCheck, updatePreCheck} from '@/api/sustainability/preCheck';
import {PreCheckQuestion, PreCheckAnswerOption, PreCheckSection} from '@/types/sustainability/preCheck';
import '@/components/PreCheck/PreCheck.css';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGripLines} from '@fortawesome/free-solid-svg-icons';
import {Help} from "@/components/Help/Help";

const SECTION_LABELS: Record<PreCheckSection, string> = {
    [PreCheckSection.GENERAL]: 'Allgemein',
    [PreCheckSection.ENVIRONMENT]: 'Umwelt',
    [PreCheckSection.SOCIAL]: 'Soziales',
    [PreCheckSection.GOVERNANCE]: 'Governance',
};

const COLUMN_CONFIG: { answer: PreCheckAnswerOption; label: string }[] = [
    {answer: PreCheckAnswerOption.EMPTY, label: 'Nicht zugeordnet'},
    {answer: PreCheckAnswerOption.NOT_RECORDED, label: 'Noch nicht erfasst'},
    {answer: PreCheckAnswerOption.PARTIALLY_RECORDED, label: 'Teilweise erfasst'},
    {answer: PreCheckAnswerOption.FULLY_RECORDED, label: 'Vollständig erfasst'},
];

const SECTIONS: PreCheckSection[] = [
    PreCheckSection.GENERAL,
    PreCheckSection.ENVIRONMENT,
    PreCheckSection.SOCIAL,
    PreCheckSection.GOVERNANCE,
];

export default function PreCheck() {
    const [questions, setQuestions] = useState<PreCheckQuestion[]>([]);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        getPreCheck(keycloak.token ?? '').then(data => {
            setQuestions(data);
            setLoaded(true);
        });
    }, []);

    const handleDragStart = (e: React.DragEvent, id: number) => {
        e.dataTransfer.setData('questionId', String(id));
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent, newAnswer: PreCheckAnswerOption) => {
        e.preventDefault();
        const id = Number(e.dataTransfer.getData('questionId'));
        const question = questions.find(q => q.id === id);
        if (!question) return;
        if (question.answer === newAnswer) return;

        const updatedQuestion: PreCheckQuestion = {
            ...question,
            answer: newAnswer,
        };

        setQuestions(prev => prev.map(q => (q.id === id ? updatedQuestion : q)));

        updatePreCheck(updatedQuestion, keycloak.token ?? '');
    };

    const renderCard = (question: PreCheckQuestion) => (
            <div
                    key={question.id}
                    className="pre-check-card"
                    draggable
                    onDragStart={e => handleDragStart(e, question.id)}
            >
                <FontAwesomeIcon icon={faGripLines} className="pre-check-card-grip"/>
                <div>
                    <div className="pre-check-card-title">{question.title}<Help message={question.helpText}/></div>
                    <div className="pre-check-card-question">{question.question}</div>
                </div>
            </div>
    );

    return (
            <div className="pre-check-wrapper">
                <h1>Vorab Check: VSME Basismodul <Help message={"Die Angaben beziehen sich nur auf das Basismodul des VSME, sind nicht abschließend vollständig und sollten den aktuellen Berichtszeitraum betreffen."}/></h1>
                <p><i>Ordnen Sie die Themen per Drag & Drop der passenden Kategorie zu</i></p>
                <p><i>Eine grafische Visualisierung des Voarb-Checks ist im nachfolgenden Reiter Reifegradmodell zu finden.</i></p>
                <div className="pre-check-container-area">
                    <div className="pre-check-container">
                        {COLUMN_CONFIG.map(({answer, label}) => (
                                <div key={answer} className="pre-check-column">
                                    <h2>{label}</h2>
                                    <div
                                            className="pre-check-column-drop"
                                            onDragOver={handleDragOver}
                                            onDrop={e => handleDrop(e, answer)}
                                    >
                                        {answer === PreCheckAnswerOption.EMPTY && loaded && questions.length === 0
                                                ? <span>Keine Themen konnten geladen werden</span>
                                                : SECTIONS.map(section => {
                                                    const sectionQuestions = questions.filter(q => q.answer === answer && q.section === section);
                                                    if (sectionQuestions.length === 0) return null;
                                                    return (
                                                            <div key={section} className="pre-check-section">
                                                                <h3>{SECTION_LABELS[section]}</h3>
                                                                {sectionQuestions.map(renderCard)}
                                                            </div>
                                                    );
                                                })}
                                    </div>
                                </div>
                        ))}
                    </div>
                </div>
            </div>
    );
}