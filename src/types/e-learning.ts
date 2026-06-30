import React from "react";

export type Page = {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
};

export type Chapter = {
    id: string;
    title: string;
    pages: Page[];
};

export type QuestionRead = {
    id: number;
    text: string;
    answers: AnswerRead[];
    given_answer: GivenAnswerRead;
}

export type AnswerRead = {
    id: number;
    text?: string;
    is_correct: boolean;
}

export type GivenAnswerRead = {
    id: number;
    question_id: string;
    answer_id: number;
}