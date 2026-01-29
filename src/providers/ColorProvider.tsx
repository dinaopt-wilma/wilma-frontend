'use client';
import React, {createContext, useContext, useMemo} from 'react';

interface Colors {
    green: string;
    blue: string;
    red: string;
    black: string;
    primaryColor: string;
}

const ColorContext = createContext<Colors | null>(null);

export const ColorProvider: React.FC<{ children: React.ReactNode; }> = ({children}) => {
    const colors = useMemo<Colors>(() => {
        const styles = getComputedStyle(document.documentElement);
        return {
            green: styles.getPropertyValue('--wilma-green'),
            blue: styles.getPropertyValue('--wilma-blue'),
            red: styles.getPropertyValue('--wilma-red'),
            black: styles.getPropertyValue('--black'),
            primaryColor: styles.getPropertyValue('--clr-primary-lt')
        };
    }, []);

    return (
            <ColorContext.Provider value={colors}>
                {children}
            </ColorContext.Provider>
    );
}

export const useColors = () => {
    const context = useContext(ColorContext);
    if (!context) {
        throw new Error('useColors must be used within a ColorProvider');
    }
    return context;
}