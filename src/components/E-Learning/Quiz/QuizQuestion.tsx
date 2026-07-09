"use client";

import {useState} from "react";
import {QuestionRead} from "@/types/e-learning";
import {postGivenAnswer} from "@/api/e-learning";
import {keycloak} from "@/auth/keycloak";
import "@/components/E-Learning/Quiz/QuizQuestion.css";
import {useApiCall} from "@/hooks/useApiCall";

interface QuizQuestionProps {
    question: QuestionRead
    onAnswered?: (questionId: number, answerId: number) => void
}

export default function QuizQuestion({question, onAnswered}: QuizQuestionProps) {
    const preAnswered = question.given_answer?.answer_id ?? null;

    const [selectedId, setSelectedId] = useState<number | null>(preAnswered);
    const [submittedAnswerId, setSubmittedAnswerId] = useState<number | null>(preAnswered);
    const call = useApiCall();

    const isLocked = submittedAnswerId !== null;

    const getAnswerState = (answerId: number): "correct" | "wrong" | "selected" | "default" => {
        if (!isLocked) {
            return selectedId === answerId ? "selected" : "default";
        }
        if (answerId === submittedAnswerId) {
            const answer = question.answers.find(a => a.id === answerId);
            return answer?.is_correct ? "correct" : "wrong";
        }
        return "default";
    };

    const handleSubmit = async () => {
        if (selectedId === null || isLocked) return;
        const res = await call(
                () => postGivenAnswer(
                        {id: 0, question_id: String(question.id), answer_id: selectedId},
                        keycloak.token ?? ""
                ),
                'Antwort speichern'
        );
        if (!res.ok) return;
        setSubmittedAnswerId(selectedId);
        onAnswered?.(question.id, selectedId);
    };

    return (
            <div className="quiz-question">
                <p>{question.text}</p>
                <div className="quiz-answers">
                    {question.answers.map((a) => {
                        const state = getAnswerState(a.id);
                        return (
                                <button
                                        key={a.id}
                                        className={`quiz-answer-btn quiz-answer-btn--${state}`}
                                        onClick={() => !isLocked && setSelectedId(a.id)}
                                        disabled={isLocked}
                                >
                                    {a.text}
                                </button>
                        );
                    })}
                </div>
                <button
                        className="quiz-submit-btn"
                        onClick={handleSubmit}
                        disabled={selectedId === null || isLocked}
                >
                    Antwort prüfen
                </button>
            </div>
    );
}