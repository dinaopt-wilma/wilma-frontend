'use server'

export async function fetchKeycloakConfig(): Promise<{
    KEYCLOAK_URL: string,
    KEYCLOAK_REALM: string,
    KEYCLOAK_CLIENT: string,
    ENABLE_AUTH: string
}> {
    return {
        KEYCLOAK_URL: process.env.KEYCLOAK_URL !== undefined ? process.env.KEYCLOAK_URL : "",
        KEYCLOAK_REALM: process.env.KEYCLOAK_REALM !== undefined ? process.env.KEYCLOAK_REALM : "",
        KEYCLOAK_CLIENT: process.env.KEYCLOAK_CLIENT_ID !== undefined ? process.env.KEYCLOAK_CLIENT_ID : "",
        ENABLE_AUTH: process.env.ENABLE_AUTH !== undefined ? process.env.ENABLE_AUTH : "0",
    }
}