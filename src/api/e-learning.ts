'use server';

import {UseFetch} from "@/api/util/fetchWrapper";
import {GivenAnswerRead, QuestionRead} from "@/types/e-learning";

const API_URL: string | undefined = process.env.API_URL

export async function getELearningQuestions(jwt: string): Promise<QuestionRead[]> {
    const response = await UseFetch(`${API_URL}e-learn-quiz/all-questions/`, jwt, {
        method: 'GET',
    });

    return await response.json();
}

export async function postGivenAnswer(answer: GivenAnswerRead, jwt: string): Promise<GivenAnswerRead> {
    const response = await UseFetch(`${API_URL}e-learn-quiz/given-answer/`, jwt, {
        method: 'POST',
        body: JSON.stringify(answer),
    });

    return await response.json();
}

export async function resetAnswers(jwt: string): Promise<any> {
    const response = await UseFetch(`${API_URL}e-learn-quiz/given-answers/`, jwt, {
        method: 'DELETE',
    });

    return response.status;
}