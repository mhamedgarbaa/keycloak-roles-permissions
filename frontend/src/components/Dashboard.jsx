import { useEffect, useState } from 'react';
import api from '../api';
import './Dashboard.css';

function Dashboard({ userInfo, hasRole }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/user/dashboard')
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement dashboard:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading" style={{minHeight: '400px'}}>
        <div className="loading-spinner"></div>
        <h2>Chargement du dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h1>Bienvenue {userInfo?.name || userInfo?.preferred_username} ! 👋</h1>
        <p className="welcome-subtitle">Voici votre tableau de bord personnalisé</p>
      </div>

      <div className="cards-grid">
        <div className="card">
          <div className="card-icon">👤</div>
          <h3>Profil</h3>
          <p>Email: {userInfo?.email || 'Non renseigné'}</p>
          <p>Username: {userInfo?.preferred_username}</p>
        </div>

        <div className="card">
          <div className="card-icon">🎭</div>
          <h3>Rôles</h3>
          <div className="roles-list">
            {hasRole('admin') && <span className="badge badge-admin">Admin</span>}
            {hasRole('manager') && <span className="badge badge-manager">Manager</span>}
            {hasRole('user') && <span className="badge badge-user">User</span>}
          </div>
        </div>

        {hasRole('manager') && (
          <div className="card">
            <div className="card-icon">📊</div>
            <h3>Rapports</h3>
            <p>Gérez vos rapports d'équipe</p>
            <a href="/reports" className="card-link">Accéder aux rapports →</a>
          </div>
        )}

        {hasRole('admin') && (
          <div className="card">
            <div className="card-icon">👥</div>
            <h3>Utilisateurs</h3>
            <p>Gérez les utilisateurs</p>
            <a href="/users" className="card-link">Gérer les utilisateurs →</a>
          </div>
        )}

        <div className="card">
          <div className="card-icon">⚙️</div>
          <h3>Paramètres</h3>
          <p>Configurez votre compte</p>
          <p className="info-text">{stats?.message || 'Dashboard actif'}</p>
        </div>

        <div className="card">
          <div className="card-icon">🔔</div>
          <h3>Notifications</h3>
          <p>Aucune nouvelle notification</p>
          <p className="info-text">Tout est à jour</p>
        </div>
      </div>

      <div className="info-section">
        <h2>À propos de votre compte</h2>
        <div className="info-grid">
          <div className="info-item">
            <strong>ID Utilisateur:</strong>
            <span>{userInfo?.sub?.substring(0, 8)}...</span>
          </div>
          <div className="info-item">
            <strong>Email vérifié:</strong>
            <span>{userInfo?.email_verified ? '✅ Oui' : '❌ Non'}</span>
          </div>
          <div className="info-item">
            <strong>Niveau d'accès:</strong>
            <span>
              {hasRole('admin') ? 'Administrateur' : hasRole('manager') ? 'Manager' : 'Utilisateur'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
