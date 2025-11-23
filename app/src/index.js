require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import des routes
const publicRoutes = require('./routes/public');
const userRoutes = require('./routes/user');
const managerRoutes = require('./routes/manager');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger simple
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Montage des routes
app.use('/api/public', publicRoutes);
app.use('/api/user', userRoutes);
app.use('/api/manager', managerRoutes);
app.use('/api/admin', adminRoutes);

// Route racine
app.get('/', (req, res) => {
  res.json({
    message: 'Keycloak Roles & Permissions API',
    version: '1.0.0',
    endpoints: {
      public: '/api/public',
      user: '/api/user',
      manager: '/api/manager',
      admin: '/api/admin'
    },
    documentation: 'https://github.com/mhamedgarbaa/keycloak-roles-permissions'
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found', 
    message: 'Endpoint non trouvé' 
  });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error('Erreur:', err);
  res.status(500).json({ 
    error: 'Internal Server Error', 
    message: err.message 
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log('=================================');
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📡 http://localhost:${PORT}`);
  console.log('=================================');
  console.log('Endpoints disponibles:');
  console.log(`  - GET  http://localhost:${PORT}/api/public/health`);
  console.log(`  - GET  http://localhost:${PORT}/api/user/profile`);
  console.log(`  - GET  http://localhost:${PORT}/api/manager/reports`);
  console.log(`  - GET  http://localhost:${PORT}/api/admin/users`);
  console.log('=================================');
});
