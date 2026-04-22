"use client";

import {QuestionRead} from "@/types/e-learning";
import Image from "next/image";
import {resetAnswers} from "@/api/e-learning";
import {keycloak} from "@/auth/keycloak";
import "@/components/E-Learning/Quiz/QuizResult.css"

interface QuizResultProps {
    questions: QuestionRead[]
    onReset: () => void
}

export default function QuizResult({questions, onReset}: QuizResultProps) {
    const answered = questions.filter(q => q.given_answer != null);
    const correct = answered.filter(q => {
        const chosen = q.answers.find(a => a.id === q.given_answer.answer_id);
        return chosen?.is_correct;
    });

    const handleReset = async () => {
        await resetAnswers(keycloak.token ?? "");
        onReset();
    };

    if (answered.length < questions.length) {
        return (
                <div className={"quiz-result"}>
                    <p>Bitte beantworten Sie zuerst alle Fragen, bevor Sie die Zusammenfassung sehen können.</p>
                    <p>{answered.length} von {questions.length} Fragen beantwortet.</p>
                </div>
        );
    }

    return (
            <div className={"quiz-result"}>
                Von {questions.length} Fragen haben Sie {correct.length} richtig beantwortet.
                {correct.length === questions.length ? (
                        <>
                            <p className={"color-green"}>Herzlichen Glückwunsch! Alles richtig!</p>
                            <Image src={"/images/wilma/thumbs_up.png"} alt={"Alle Antworten korrekt"} width={300}
                                   height={300}/>
                        </>
                ) : (
                        <p>Gut versucht! Schauen Sie sich die Inhalte gerne noch einmal an und versuchen Sie es
                            erneut.</p>
                )}
                <div>
                    <button className={"quiz-result-button"} onClick={handleReset}>Quiz zurücksetzen</button>
                </div>
            </div>
    );
}