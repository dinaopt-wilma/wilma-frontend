'use client'
import React, {createContext, useEffect, useState} from 'react';
import {fetchKeycloakConfig} from "@/api/config";
import {initKeycloak, keycloak, logout} from "@/auth/keycloak";

const KeycloakContext = createContext<{
    initialized: boolean;
    authenticated: boolean;
    user: { name?: string; email?: string } | null;
    logout: () => void;
}>({
    initialized: false,
    authenticated: false,
    user: null,
    logout: () => {},
});

export const KeycloakProvider = ({children}: { children: React.ReactNode }) => {
    const [initialized, setInitialized] = useState(false);
    const [authenticated, setAuthenticated] = useState(false);
    const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
    const [config, setConfig] = useState<any>({});

    useEffect(() => {
        async function loadConfig() {
            fetchKeycloakConfig().then(c => setConfig(c));
        }

        loadConfig();

        initKeycloak()
                .then(auth => {
                    // @ts-ignore
                    setAuthenticated(auth);
                    setInitialized(true);

                    if (keycloak && auth) {
                        setUser({
                            name: keycloak.tokenParsed?.preferred_username,
                            email: keycloak.tokenParsed?.email,
                        });
                    }
                    console.log(keycloak)
                })
                .catch(err => {
                    console.error('Failed to initialize Keycloak', err);
                });
    }, []);

    if (initialized && config.ENABLE_AUTH === "0") {
        return (
                <KeycloakContext.Provider value={{initialized, authenticated, user, logout}}>
                    {children}
                </KeycloakContext.Provider>
        )
    }

    return (
            initialized && keycloak.token !== undefined ?
                    <KeycloakContext.Provider value={{initialized, authenticated, user, logout}}>
                        {children}
                    </KeycloakContext.Provider> : "Loading..."
    );
};