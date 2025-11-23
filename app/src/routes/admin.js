const express = require('express');
const router = express.Router();
const { verifyToken, extractUserInfo, hasRole } = require('../middleware/auth');

// Toutes les routes nécessitent une authentification ET le rôle 'admin'
router.use(verifyToken);
router.use(hasRole('admin'));

// Base de données simulée pour les utilisateurs
let users = [
  {
    id: 1,
    username: 'john.doe',
    email: 'john.doe@example.com',
    name: 'John Doe',
    roles: ['user'],
    status: 'active',
    createdAt: '2024-01-15T08:00:00Z'
  },
  {
    id: 2,
    username: 'jane.manager',
    email: 'jane.manager@example.com',
    name: 'Jane Manager',
    roles: ['user', 'manager'],
    status: 'active',
    createdAt: '2024-01-10T09:00:00Z'
  },
  {
    id: 3,
    username: 'bob.admin',
    email: 'bob.admin@example.com',
    name: 'Bob Admin',
    roles: ['user', 'manager', 'admin'],
    status: 'active',
    createdAt: '2024-01-01T10:00:00Z'
  }
];

/**
 * GET /api/admin/users
 * Liste tous les utilisateurs
 */
router.get('/users', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Liste des utilisateurs',
    admin: userInfo.username,
    total: users.length,
    users: users
  });
});

/**
 * GET /api/admin/users/:id
 * Récupère un utilisateur spécifique
 */
router.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Utilisateur ${userId} introuvable`
    });
  }
  
  res.json({
    message: 'Détails utilisateur',
    user: {
      ...user,
      details: {
        lastLogin: '2024-02-20T15:30:00Z',
        loginCount: 156,
        permissions: ['read', 'write', 'delete']
      }
    }
  });
});

/**
 * POST /api/admin/users
 * Crée un nouvel utilisateur
 */
router.post('/users', (req, res) => {
  const userInfo = extractUserInfo(req);
  const { username, email, name, roles } = req.body;
  
  // Validation
  if (!username || !email || !name) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Les champs username, email et name sont requis'
    });
  }
  
  // Vérifier si l'utilisateur existe déjà
  if (users.find(u => u.username === username)) {
    return res.status(409).json({
      error: 'Conflict',
      message: `L'utilisateur ${username} existe déjà`
    });
  }
  
  const newUser = {
    id: users.length + 1,
    username,
    email,
    name,
    roles: roles || ['user'],
    status: 'active',
    createdAt: new Date().toISOString(),
    createdBy: userInfo.username
  };
  
  users.push(newUser);
  
  res.status(201).json({
    message: 'Utilisateur créé avec succès',
    user: newUser
  });
});

/**
 * PUT /api/admin/users/:id
 * Met à jour un utilisateur
 */
router.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Utilisateur ${userId} introuvable`
    });
  }
  
  const { email, name, roles, status } = req.body;
  
  if (email) users[userIndex].email = email;
  if (name) users[userIndex].name = name;
  if (roles) users[userIndex].roles = roles;
  if (status) users[userIndex].status = status;
  
  users[userIndex].updatedAt = new Date().toISOString();
  
  res.json({
    message: 'Utilisateur mis à jour',
    user: users[userIndex]
  });
});

/**
 * DELETE /api/admin/users/:id
 * Supprime un utilisateur
 */
router.delete('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Utilisateur ${userId} introuvable`
    });
  }
  
  // Empêcher la suppression de son propre compte
  const currentUser = extractUserInfo(req);
  if (users[userIndex].username === currentUser.username) {
    return res.status(403).json({
      error: 'Forbidden',
      message: 'Vous ne pouvez pas supprimer votre propre compte'
    });
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    message: 'Utilisateur supprimé',
    user: deletedUser
  });
});

/**
 * GET /api/admin/stats
 * Statistiques système
 */
router.get('/stats', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Statistiques système',
    admin: userInfo.username,
    stats: {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.status === 'active').length,
      usersByRole: {
        admin: users.filter(u => u.roles.includes('admin')).length,
        manager: users.filter(u => u.roles.includes('manager')).length,
        user: users.filter(u => u.roles.includes('user')).length
      },
      systemHealth: {
        cpu: '45%',
        memory: '2.1GB / 8GB',
        uptime: '15 days'
      }
    }
  });
});

/**
 * POST /api/admin/users/:id/roles
 * Ajoute un rôle à un utilisateur
 */
router.post('/users/:id/roles', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Utilisateur ${userId} introuvable`
    });
  }
  
  const { role } = req.body;
  
  if (!role) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Le champ role est requis'
    });
  }
  
  if (user.roles.includes(role)) {
    return res.status(409).json({
      error: 'Conflict',
      message: `L'utilisateur possède déjà le rôle ${role}`
    });
  }
  
  user.roles.push(role);
  user.updatedAt = new Date().toISOString();
  
  res.json({
    message: `Rôle ${role} ajouté`,
    user: user
  });
});

/**
 * DELETE /api/admin/users/:id/roles/:role
 * Retire un rôle à un utilisateur
 */
router.delete('/users/:id/roles/:role', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Utilisateur ${userId} introuvable`
    });
  }
  
  const { role } = req.params;
  
  if (!user.roles.includes(role)) {
    return res.status(404).json({
      error: 'Not Found',
      message: `L'utilisateur ne possède pas le rôle ${role}`
    });
  }
  
  user.roles = user.roles.filter(r => r !== role);
  user.updatedAt = new Date().toISOString();
  
  res.json({
    message: `Rôle ${role} retiré`,
    user: user
  });
});

module.exports = router;
