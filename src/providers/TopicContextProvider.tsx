'use client';
import React, {createContext, useContext, useEffect, useState} from 'react';
import {getChosenType, putChosenType} from "@/api/topics";
import {keycloak} from "@/auth/keycloak";
import {TopicType} from "@/types/topic";
import {useApiCall} from "@/hooks/useApiCall";

interface TopicContextType {
    done: boolean;
    setDone: (v: boolean) => void;
    topicLevel: TopicType | null;
    setTopicLevel: (t: TopicType | null) => void;
}

const Context = createContext<TopicContextType | undefined>(undefined);

export const useTopicContext = () => {
    const context = useContext(Context);
    if (context === undefined) {
        throw new Error('useTopicContext must be used within a TopicContextProvider');
    }
    return context;
};

export const TopicContextProvider: React.FC<{
    children: React.ReactNode;
}> = ({children}) => {
    const [done, setDone] = useState(false);
    const [topicLevel, setTopicLevel] = useState<TopicType | null>(null);
    const call = useApiCall();

    useEffect(() => {
        call(() => getChosenType(keycloak.token ?? ''), 'Themenauswahl laden').then((res) => {
            if (res.ok) setTopicLevel(res.data.type);
        });
    }, [call]);

    useEffect(() => {
        if (topicLevel !== null) {
            call(() => putChosenType({
                id: 0,
                type: topicLevel,
            }, keycloak.token ?? ''), 'Themenauswahl speichern');
        }
    }, [topicLevel, call]);

    return (
            <Context.Provider value={{done, setDone, topicLevel, setTopicLevel}}>
                {children}
            </Context.Provider>
    );
};