const express = require('express');
const router = express.Router();
const { verifyToken, extractUserInfo, hasRole } = require('../middleware/auth');

// Toutes les routes nécessitent une authentification ET le rôle 'manager'
router.use(verifyToken);
router.use(hasRole('manager'));

// Base de données simulée pour les rapports
let reports = [
  {
    id: 1,
    title: 'Rapport mensuel Janvier',
    type: 'monthly',
    status: 'completed',
    createdBy: 'jane.manager',
    createdAt: '2024-01-31T10:00:00Z'
  },
  {
    id: 2,
    title: 'Analyse des performances Q1',
    type: 'quarterly',
    status: 'in-progress',
    createdBy: 'jane.manager',
    createdAt: '2024-02-15T14:30:00Z'
  }
];

/**
 * GET /api/manager/reports
 * Liste tous les rapports
 */
router.get('/reports', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Liste des rapports',
    manager: userInfo.username,
    total: reports.length,
    reports: reports
  });
});

/**
 * GET /api/manager/reports/:id
 * Récupère un rapport spécifique
 */
router.get('/reports/:id', (req, res) => {
  const reportId = parseInt(req.params.id);
  const report = reports.find(r => r.id === reportId);
  
  if (!report) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Rapport ${reportId} introuvable`
    });
  }
  
  res.json({
    message: 'Détails du rapport',
    report: {
      ...report,
      details: {
        content: 'Contenu du rapport...',
        metrics: {
          sales: 125000,
          growth: '+15%',
          customers: 342
        }
      }
    }
  });
});

/**
 * POST /api/manager/reports
 * Crée un nouveau rapport
 */
router.post('/reports', (req, res) => {
  const userInfo = extractUserInfo(req);
  const { title, type } = req.body;
  
  if (!title || !type) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Les champs title et type sont requis'
    });
  }
  
  const newReport = {
    id: reports.length + 1,
    title,
    type,
    status: 'draft',
    createdBy: userInfo.username,
    createdAt: new Date().toISOString()
  };
  
  reports.push(newReport);
  
  res.status(201).json({
    message: 'Rapport créé avec succès',
    report: newReport
  });
});

/**
 * PUT /api/manager/reports/:id
 * Met à jour un rapport
 */
router.put('/reports/:id', (req, res) => {
  const reportId = parseInt(req.params.id);
  const reportIndex = reports.findIndex(r => r.id === reportId);
  
  if (reportIndex === -1) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Rapport ${reportId} introuvable`
    });
  }
  
  const { title, type, status } = req.body;
  
  if (title) reports[reportIndex].title = title;
  if (type) reports[reportIndex].type = type;
  if (status) reports[reportIndex].status = status;
  
  reports[reportIndex].updatedAt = new Date().toISOString();
  
  res.json({
    message: 'Rapport mis à jour',
    report: reports[reportIndex]
  });
});

/**
 * DELETE /api/manager/reports/:id
 * Supprime un rapport
 */
router.delete('/reports/:id', (req, res) => {
  const reportId = parseInt(req.params.id);
  const reportIndex = reports.findIndex(r => r.id === reportId);
  
  if (reportIndex === -1) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Rapport ${reportId} introuvable`
    });
  }
  
  const deletedReport = reports.splice(reportIndex, 1)[0];
  
  res.json({
    message: 'Rapport supprimé',
    report: deletedReport
  });
});

/**
 * GET /api/manager/team
 * Liste des membres de l'équipe
 */
router.get('/team', (req, res) => {
  const userInfo = extractUserInfo(req);
  
  res.json({
    message: 'Équipe gérée',
    manager: userInfo.username,
    team: [
      { id: 1, name: 'John Doe', role: 'user', status: 'active' },
      { id: 2, name: 'Alice Smith', role: 'user', status: 'active' },
      { id: 3, name: 'Bob Johnson', role: 'user', status: 'inactive' }
    ]
  });
});

module.exports = router;
