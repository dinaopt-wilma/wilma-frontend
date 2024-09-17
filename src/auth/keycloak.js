'use client'
import Keycloak from 'keycloak-js';

const keycloakConfig = {
    url: process.env.NEXT_PUBLIC_KEYCLOAK_URL,
    realm: process.env.NEXT_PUBLIC_KEYCLOAK_REALM,
    clientId: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID,
};

let keycloak;
let isInitialized = false;

if (typeof window !== 'undefined') {
    keycloak = new Keycloak(keycloakConfig);
    keycloak.onTokenExpired = () => {
        keycloak.updateToken(30).success(() => {
            console.log('token refreshed');
        }).error(() => {
            console.log('error while refreshing token.')
            keycloak.logout();
        })
    };
}

export const initKeycloak = () => {
    if (process.env.NEXT_PUBLIC_ENABLE_AUTH === "0") {
        console.log("Skipping Keycloak init");
        return Promise.resolve();
    }
    if (!isInitialized && keycloak) {
        console.log("Initialising Keycloak...");
        isInitialized = true;
        return keycloak
            .init({onLoad: 'login-required', checkLoginIframe: false})
            .then(authenticated => authenticated)
            .catch(err => {
                isInitialized = false;
                console.error('Failed to initialize Keycloak', err);
                throw err;
            });
    }
    return Promise.resolve(keycloak?.authenticated ?? false);
};

export const logout = () => {
    if (keycloak) {
        keycloak.logout();
    }
};

export {keycloak};