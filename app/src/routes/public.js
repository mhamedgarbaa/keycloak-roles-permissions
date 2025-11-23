const express = require('express');
const router = express.Router();

/**
 * GET /api/public/health
 * Health check endpoint - accessible sans authentification
 */
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Keycloak Roles API',
    version: '1.0.0'
  });
});

/**
 * GET /api/public/info
 * Information publique sur l'API
 */
router.get('/info', (req, res) => {
  res.json({
    name: 'Keycloak Roles & Permissions API',
    description: 'API de démonstration avec authentification Keycloak',
    version: '1.0.0',
    author: 'Mhamed Garbaa',
    endpoints: {
      public: [
        'GET /api/public/health',
        'GET /api/public/info'
      ],
      authenticated: [
        'GET /api/user/profile',
        'GET /api/user/dashboard'
      ],
      manager: [
        'GET /api/manager/reports',
        'POST /api/manager/reports'
      ],
      admin: [
        'GET /api/admin/users',
        'POST /api/admin/users',
        'DELETE /api/admin/users/:id'
      ]
    },
    authentication: {
      type: 'Bearer Token',
      keycloak: {
        realm: process.env.KEYCLOAK_REALM,
        url: process.env.KEYCLOAK_URL
      }
    }
  });
});

module.exports = router;
