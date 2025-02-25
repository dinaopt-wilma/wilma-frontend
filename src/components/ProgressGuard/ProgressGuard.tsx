'use client'
import React, { useEffect, useState } from 'react';
import { getProgress } from '@/api/progress';
import StepError from "@/components/StepError/stepError";

interface ProgressGuardProps {
    requiredStep: number;
    children: React.ReactNode;
}

export default function ProgressGuard({ requiredStep, children }: ProgressGuardProps) {
    const [currentProgress, setCurrentProgress] = useState<number>(0);
    const isDev = process.env.NEXT_PUBLIC_ISDEV === 'true';

    useEffect(() => {
        getProgress("total")
                .then((progressData) => {
                    setCurrentProgress(progressData.current);
                })
                .catch((error) => {
                    console.error('Fehler beim Laden des Fortschritts', error);
                });
    }, []);

    if (isDev || currentProgress >= requiredStep) {
        return <>{children}</>;
    }

    return (
            <StepError currentStep={currentProgress}/>
    );
}
