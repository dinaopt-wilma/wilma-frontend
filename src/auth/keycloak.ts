'use client'
import Keycloak from 'keycloak-js';
import {fetchKeycloakConfig} from "@/api/config";

let keycloak: Keycloak;

if (typeof window !== 'undefined') {
    keycloak = new Keycloak();
    keycloak.onTokenExpired = () => {
        // @ts-ignore
        keycloak.updateToken(30).success(() => {
            console.log('token refreshed');
        }).error(() => {
            console.log('error while refreshing token.')
            keycloak.logout();
        })
    };
}
let isInitialized = false;

export const initKeycloak = async () => {
    let config = await fetchKeycloakConfig();

    if (config.ENABLE_AUTH === "0") {
        console.log("Skipping Keycloak init");
        return Promise.resolve();
    }

    if (!isInitialized && keycloak) {
        const keycloakConfig = {
            url: config.KEYCLOAK_URL,
            realm: config.KEYCLOAK_REALM,
            clientId: config.KEYCLOAK_CLIENT,
        };
        console.log("Initialising Keycloak...");

        keycloak = new Keycloak(keycloakConfig);
        keycloak.onTokenExpired = () => {
            // @ts-ignore
            keycloak.updateToken(30).then(() => {
                console.log('token refreshed');
            }).catch(() => {
                console.log('error while refreshing token.')
                keycloak.logout();
            })
        };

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
        keycloak.logout({redirectUri: window.location.origin});
    }
};

export {keycloak};