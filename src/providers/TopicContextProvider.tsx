'use client';
import React, {createContext, useContext, useEffect, useState} from 'react';
import {getChosenType, putChosenType} from "@/api/topics";
import {keycloak} from "@/auth/keycloak";
import {TopicType} from "@/types/topic";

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

    useEffect(() => {
        getChosenType(keycloak.token ?? '').then((r) => setTopicLevel(r.type));
    }, []);

    useEffect(() => {
        if (topicLevel !== null) {
            putChosenType({
                id: 0,
                type: topicLevel,
            }, keycloak.token ?? '');
        }
    }, [topicLevel]);

    return (
            <Context.Provider value={{done, setDone, topicLevel, setTopicLevel}}>
                {children}
            </Context.Provider>
    );
};