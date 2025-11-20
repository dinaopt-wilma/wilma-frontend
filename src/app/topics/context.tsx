import React, {createContext, useContext, useEffect} from 'react';
import {postChosenType} from "@/api/topics";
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
        throw new Error('useTopicContext must be used within a TutorialProvider');
    }
    return context;
};

export const TopicContextProvider: React.FC<{
    children: React.ReactNode;
    done: boolean;
    setDone: (v: boolean) => void;
    topicLevel: TopicType | null;
    setTopicLevel: (t: TopicType | null) => void;
}> = ({children, done, setDone, topicLevel, setTopicLevel}) => {
    useEffect(() => {
        topicLevel !== null && postChosenType({
            id: 0,
            type: topicLevel,
        }, keycloak.token ?? '')
    }, [topicLevel]);

    return (
            <Context.Provider value={{done, setDone, topicLevel, setTopicLevel}}>
                {children}
            </Context.Provider>
    );
};