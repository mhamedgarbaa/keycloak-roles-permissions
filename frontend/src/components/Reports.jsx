import { useEffect, useState } from 'react';
import api from '../api';
import './Reports.css';

function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReport, setEditingReport] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    setLoading(true);
    api.get('/manager/reports')
      .then(res => {
        setReports(res.data.reports || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement rapports:', err);
        setLoading(false);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingReport) {
      // Update report
      api.put(`/manager/reports/${editingReport.id}`, formData)
        .then(() => {
          loadReports();
          resetForm();
        })
        .catch(err => console.error('Erreur modification:', err));
    } else {
      // Create new report
      api.post('/manager/reports', formData)
        .then(() => {
          loadReports();
          resetForm();
        })
        .catch(err => console.error('Erreur création:', err));
    }
  };

  const handleEdit = (report) => {
    setEditingReport(report);
    setFormData({ title: report.title, content: report.content });
    setShowForm(true);
  };

  const handleDelete = (reportId) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce rapport ?')) {
      api.delete(`/manager/reports/${reportId}`)
        .then(() => loadReports())
        .catch(err => console.error('Erreur suppression:', err));
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingReport(null);
    setFormData({ title: '', content: '' });
  };

  if (loading) {
    return (
      <div className="loading" style={{minHeight: '400px'}}>
        <div className="loading-spinner"></div>
        <h2>Chargement des rapports...</h2>
      </div>
    );
  }

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1>📊 Gestion des Rapports</h1>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? '❌ Annuler' : '➕ Nouveau Rapport'}
        </button>
      </div>

      {showForm && (
        <div className="report-form-card">
          <h2>{editingReport ? '✏️ Modifier le rapport' : '➕ Créer un nouveau rapport'}</h2>
          <form onSubmit={handleSubmit} className="report-form">
            <div className="form-group">
              <label>Titre du rapport</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="Ex: Rapport mensuel Janvier 2025"
                required
              />
            </div>
            <div className="form-group">
              <label>Contenu</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                placeholder="Détails du rapport..."
                rows="6"
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingReport ? '💾 Enregistrer' : '✅ Créer'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="reports-grid">
        {reports.length === 0 ? (
          <div className="empty-state">
            <p>📭 Aucun rapport disponible</p>
            <p className="empty-subtitle">Créez votre premier rapport pour commencer</p>
          </div>
        ) : (
          reports.map(report => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <h3>{report.title}</h3>
                <span className="report-date">
                  {new Date(report.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <div className="report-content">
                <p>{report.content}</p>
              </div>
              <div className="report-actions">
                <button onClick={() => handleEdit(report)} className="btn-edit">
                  ✏️ Modifier
                </button>
                <button onClick={() => handleDelete(report.id)} className="btn-delete">
                  🗑️ Supprimer
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="team-section">
        <h2>👥 Équipe</h2>
        <div className="team-info">
          <p>Gérez votre équipe et consultez les statistiques</p>
          <button 
            onClick={() => api.get('/manager/team').then(res => alert(JSON.stringify(res.data, null, 2)))}
            className="btn-secondary"
          >
            Voir l'équipe
          </button>
        </div>
      </div>
    </div>
  );
}

export default Reports;
