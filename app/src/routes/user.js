const express = require('express');
const router = express.Router();
const { verifyToken, extractUserInfo, hasRole } = require('../middleware/auth');

// Toutes les routes nécessitent une authentification
router.use(verifyToken);

/**
 * GET /api/user/profile
 * Récupère le profil de l'utilisateur connecté
 */
router.get('/profile', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Profil utilisateur',
    user: userInfo,
    token: {
      sub: req.user.sub,
      exp: req.user.exp,
      iat: req.user.iat
    }
  });
});

/**
 * GET /api/user/dashboard
 * Dashboard utilisateur - accessible à tous les utilisateurs authentifiés
 */
router.get('/dashboard', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Bienvenue sur votre dashboard',
    user: userInfo.username,
    stats: {
      loginCount: 42,
      lastLogin: new Date().toISOString(),
      accountCreated: '2024-01-01'
    },
    quickLinks: [
      { label: 'Mon profil', url: '/api/user/profile' },
      { label: 'Paramètres', url: '/api/user/settings' }
    ]
  });
});

/**
 * GET /api/user/settings
 * Paramètres utilisateur
 */
router.get('/settings', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Paramètres utilisateur',
    user: userInfo.username,
    settings: {
      language: 'fr',
      timezone: 'Europe/Paris',
      notifications: {
        email: true,
        push: false
      },
      theme: 'light'
    }
  });
});

module.exports = router;
