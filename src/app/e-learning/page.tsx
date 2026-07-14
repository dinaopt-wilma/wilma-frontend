"use client";

import {Header} from "@/components/Header/Header";
import React, {useCallback, useEffect, useMemo, useState} from "react";
import "@/app/e-learning/styles.css";
import "@/components/E-Learning/e-learning.css";
import {Chapter, QuestionRead} from "@/types/e-learning";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown, faAngleUp, faBackwardStep, faForwardStep} from "@fortawesome/free-solid-svg-icons";
import {getELearningQuestions} from "@/api/e-learning";
import {keycloak} from "@/auth/keycloak";
import QuizQuestion from "@/components/E-Learning/Quiz/QuizQuestion";
import QuizResult from "@/components/E-Learning/Quiz/QuizResult";
import {chaptersData} from "@/app/e-learning/eLearnChapter";
import {useApiCall} from "@/hooks/useApiCall";


export default function ELearning() {
    const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
    const [currentPageIndex, setCurrentPageIndex] = useState(0);
    const [expandedChapters, setExpandedChapters] = useState<Set<string>>(
            new Set([chaptersData[0].id])
    );
    const [quiz, setQuiz] = useState<QuestionRead[]>();
    const call = useApiCall();

    const handleAnswered = useCallback((questionId: number, answerId: number) => {
        setQuiz(prev => prev?.map(q =>
                q.id === questionId
                        ? {...q, given_answer: {id: 0, question_id: String(questionId), answer_id: answerId}}
                        : q
        ));
    }, []);

    const handleReset = useCallback(() => {
        call(() => getELearningQuestions(keycloak.token ?? ""), 'Quiz laden').then((res) => {
            if (res.ok) {
                setQuiz(res.data);
                setCurrentPageIndex(0);
            }
        });
    }, [call]);

    const chapters = useMemo<Chapter[]>(() => {
        return chaptersData.map(chap => {
            if (chap.id !== "chap-6") return chap;
            return {
                ...chap,
                pages: [
                    ...(quiz ?? []).map((q, idx) => ({
                        id: `quiz-${q.id}`,
                        title: `Frage ${idx + 1}`,
                        content: <QuizQuestion question={q} onAnswered={handleAnswered}/>
                    })),
                    {
                        id: "quiz-result",
                        title: "Zusammenfassung",
                        content: <QuizResult questions={quiz ?? []} onReset={handleReset}/>
                    }
                ]
            };
        });
    }, [quiz, handleAnswered]);

    useEffect(() => {
        call(() => getELearningQuestions(keycloak.token ?? ""), 'Quiz laden').then((res) => {
            if (res.ok) setQuiz(res.data);
        });
    }, [call]);

    const toggleChapter = (chapId: string) => {
        setExpandedChapters(prev => {
            const next = new Set(prev);
            if (next.has(chapId)) {
                next.delete(chapId);
            } else {
                next.add(chapId);
            }
            return next;
        });
    };

    const currentChapter = chapters[currentChapterIndex];
    const currentPage = currentChapter.pages[currentPageIndex];

    const allPagesList = chapters.flatMap(chap =>
            chap.pages.map(page => ({chapId: chap.id, pageId: page.id, ...page}))
    );

    const flatIndex = allPagesList.findIndex(
            p => p.chapId === currentChapter.id && p.pageId === currentPage.id
    );

    const hasNext = flatIndex < allPagesList.length - 1;
    const hasPrev = flatIndex > 0;

    const goToPage = (newFlatIndex: number) => {
        const target = allPagesList[newFlatIndex];
        const newChapIndex = chapters.findIndex(c => c.id === target.chapId);
        const newPageIndex = chapters[newChapIndex].pages.findIndex(p => p.id === target.pageId);
        setCurrentChapterIndex(newChapIndex);
        setCurrentPageIndex(newPageIndex);
        if (target.chapId !== currentChapter.id) {
            setExpandedChapters(prev => {
                const next = new Set(prev);
                next.delete(currentChapter.id);
                next.add(target.chapId);
                return next;
            });
        }
    };

    return (
            <div className="layout-container">
                <Header simple/>

                <div className="e-learning-page">
                    <div className="e-learning-container">

                        <nav className="e-learn-sidebar">
                            <div className="e-learn-sidebar-header">
                                <h2>Inhaltsverzeichnis</h2>
                            </div>

                            {chapters.map((chap, cIdx) => {
                                const isExpanded = expandedChapters.has(chap.id);
                                return (
                                        <div key={chap.id}>
                                            <div
                                                    className="e-learn-chapter-title"
                                                    onClick={() => toggleChapter(chap.id)}
                                            >
                                                {chap.title}
                                                <FontAwesomeIcon icon={isExpanded ? faAngleUp : faAngleDown}/>
                                            </div>
                                            {isExpanded && chapters[cIdx].pages.map((page, pIdx) => {
                                                const isActive = cIdx === currentChapterIndex && pIdx === currentPageIndex;
                                                return (
                                                        <button
                                                                key={pIdx}
                                                                onClick={() => {
                                                                    setCurrentChapterIndex(cIdx);
                                                                    setCurrentPageIndex(pIdx);
                                                                }}
                                                                className={`e-learn-page-btn ${isActive ? 'active' : ''}`}
                                                        >
                                                            {page.title}
                                                        </button>
                                                );
                                            })}
                                        </div>
                                );
                            })}
                        </nav>

                        <main className="e-learn-main-wrapper">
                            <div className="e-learn-scrollable-content">
                                <h1>{currentPage.title}</h1>

                                <div key={currentPage.id}
                                     className="e-learn-chapter-content">{currentPage.content}</div>
                            </div>

                            <div className="e-learn-nav-buttons-container">
                                <div className="e-learn-nav-buttons">
                                    <button
                                            onClick={() => goToPage(flatIndex - 1)}
                                            disabled={!hasPrev}
                                    >
                                        <FontAwesomeIcon icon={faBackwardStep}/> Zurück
                                    </button>
                                    <span className="e-learn-nav-status">
                                            Seite {flatIndex + 1} von {allPagesList.length}
                                        </span>

                                    <button
                                            onClick={() => goToPage(flatIndex + 1)}
                                            disabled={!hasNext}
                                            className="next-btn"
                                    >
                                        Weiter <FontAwesomeIcon icon={faForwardStep}/>
                                    </button>
                                </div>
                            </div>
                        </main>

                    </div>
                </div>
            </div>
    );
}
