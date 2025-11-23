import Keycloak from 'keycloak-js';

// Configuration Keycloak pour le frontend
const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'MyApp',
  clientId: 'myapp-client'
});

// Activer les logs pour le débogage
keycloak.onReady = (authenticated) => {
  console.log('Keycloak ready. Authenticated:', authenticated);
};

keycloak.onAuthSuccess = () => {
  console.log('Auth success');
};

keycloak.onAuthError = (errorData) => {
  console.error('Auth error:', errorData);
};

keycloak.onTokenExpired = () => {
  console.log('Token expired, refreshing...');
  keycloak.updateToken(30).catch(() => {
    console.error('Failed to refresh token');
  });
};

export default keycloak;
