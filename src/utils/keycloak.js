import Keycloak from 'keycloak-js';

let keycloak = null;

if (typeof window !== 'undefined') {
  if (!window.__keycloakInstance) {
    window.__keycloakInstance = new Keycloak({
      url: process.env.NEXT_PUBLIC_KEYCLOAK_URL,
      realm: process.env.NEXT_PUBLIC_KEYCLOAK_REALM,
      clientId: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID,
    });
  }

  keycloak = window.__keycloakInstance;
}

export default keycloak;

export const keycloakClient = keycloak;
