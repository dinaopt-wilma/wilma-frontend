import React, {createContext, useContext} from 'react';

interface TopicContextType {
    done: boolean;
    setDone: (v: boolean) => void;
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
}> = ({children, done, setDone}) => {
    return (
            <Context.Provider value={{done, setDone}}>
                {children}
            </Context.Provider>
    );
};