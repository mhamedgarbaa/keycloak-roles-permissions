const jwt = require('jsonwebtoken');
const jwksClient = require('jwks-rsa');
const keycloakConfig = require('../config/keycloak');

// Client JWKS pour récupérer les clés publiques
const client = jwksClient({
  jwksUri: keycloakConfig.jwksUri,
  cache: true,
  cacheMaxAge: 86400000 // 24 heures
});

// Fonction pour obtenir la clé de signature
function getKey(header, callback) {
  client.getSigningKey(header.kid, (err, key) => {
    if (err) {
      callback(err);
      return;
    }
    const signingKey = key.getPublicKey();
    callback(null, signingKey);
  });
}

/**
 * Middleware pour vérifier le JWT token
 */
async function verifyToken(req, res, next) {
  try {
    // Extraire le token du header Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'Unauthorized', 
        message: 'Token manquant ou invalide' 
      });
    }

    const token = authHeader.substring(7); // Enlever "Bearer "

    // Vérifier et décoder le token
    jwt.verify(token, getKey, {
      issuer: keycloakConfig.issuer,
      algorithms: ['RS256']
    }, (err, decoded) => {
      if (err) {
        return res.status(401).json({ 
          error: 'Unauthorized', 
          message: 'Token expiré ou invalide',
          details: err.message
        });
      }

      // Attacher les infos utilisateur à la requête
      req.user = decoded;
      next();
    });
  } catch (error) {
    return res.status(500).json({ 
      error: 'Internal Server Error', 
      message: 'Erreur lors de la vérification du token' 
    });
  }
}

/**
 * Extraire les informations utilisateur du token
 */
function extractUserInfo(req) {
  if (!req.user) return null;
  
  return {
    username: req.user.preferred_username,
    email: req.user.email,
    name: req.user.name,
    realmRoles: req.user.realm_access?.roles || [],
    clientRoles: req.user.resource_access?.[keycloakConfig.clientId]?.roles || []
  };
}

/**
 * Middleware pour vérifier un rôle spécifique
 */
function hasRole(role) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        error: 'Unauthorized', 
        message: 'Authentification requise' 
      });
    }

    const realmRoles = req.user.realm_access?.roles || [];
    const clientRoles = req.user.resource_access?.[keycloakConfig.clientId]?.roles || [];
    
    const hasRealmRole = realmRoles.includes(role);
    const hasClientRole = clientRoles.includes(role);

    if (!hasRealmRole && !hasClientRole) {
      return res.status(403).json({ 
        error: 'Forbidden', 
        message: `Rôle requis: ${role}`,
        yourRoles: { realmRoles, clientRoles }
      });
    }

    next();
  };
}

/**
 * Middleware pour vérifier si l'utilisateur a au moins un des rôles
 */
function hasAnyRole(roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        error: 'Unauthorized', 
        message: 'Authentification requise' 
      });
    }

    const realmRoles = req.user.realm_access?.roles || [];
    const clientRoles = req.user.resource_access?.[keycloakConfig.clientId]?.roles || [];
    
    const hasRequiredRole = roles.some(role => 
      realmRoles.includes(role) || clientRoles.includes(role)
    );

    if (!hasRequiredRole) {
      return res.status(403).json({ 
        error: 'Forbidden', 
        message: `Un des rôles requis: ${roles.join(', ')}`,
        yourRoles: { realmRoles, clientRoles }
      });
    }

    next();
  };
}

module.exports = {
  verifyToken,
  extractUserInfo,
  hasRole,
  hasAnyRole
};
