'use server';

import {GivenAnswerRead, QuestionRead} from "@/types/e-learning";
import {apiRequest} from "@/api/util/fetchWrapper";
import type {Result} from "@/types/apiResult";
import {UseFetch} from "@/api/util/fetchWrapper";

const API_URL: string | undefined = process.env.API_URL

export async function getELearningQuestions(jwt: string): Promise<Result<QuestionRead[]>> {
    return apiRequest<QuestionRead[]>(`${API_URL}e-learn-quiz/all-questions/`, jwt, {
        method: 'GET',
    });
}

export async function postGivenAnswer(answer: GivenAnswerRead, jwt: string): Promise<Result<GivenAnswerRead>> {
    return apiRequest<GivenAnswerRead>(`${API_URL}e-learn-quiz/given-answer/`, jwt, {
        method: 'POST',
        body: JSON.stringify(answer),
    });
}

export async function resetAnswers(jwt: string): Promise<any> {
    const response = await UseFetch(`${API_URL}e-learn-quiz/given-answers/`, jwt, {
        method: 'DELETE',
    });

    return response.status;
}