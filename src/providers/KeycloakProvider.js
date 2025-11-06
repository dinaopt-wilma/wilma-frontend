'use client'
import React, {createContext, useContext, useEffect, useState} from 'react';
import {fetchKeycloakConfig} from "@/api/config";
import {initKeycloak, keycloak, logout} from "@/auth/keycloak";

const KeycloakContext = createContext({
    initialized: false,
    authenticated: false,
    user: null,
    logout: () => {},
});

export const KeycloakProvider = ({children}) => {
    const [initialized, setInitialized] = useState(false);
    const [authenticated, setAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [config, setConfig] = useState({});

    useEffect(() => {
        async function loadConfig() {
            fetchKeycloakConfig().then(c => setConfig(c));
        }

        loadConfig();

        initKeycloak()
            .then(auth => {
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

export const useKeycloak = () => useContext(KeycloakContext);