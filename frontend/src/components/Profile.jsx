import { useEffect, useState } from 'react';
import api from '../api';
import './Profile.css';

function Profile({ userInfo }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/user/profile')
      .then(res => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement profil:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading" style={{minHeight: '400px'}}>
        <div className="loading-spinner"></div>
        <h2>Chargement du profil...</h2>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {(userInfo?.name || userInfo?.preferred_username)?.charAt(0).toUpperCase()}
        </div>
        <h1>{userInfo?.name || userInfo?.preferred_username}</h1>
        <p className="profile-subtitle">{userInfo?.email}</p>
      </div>

      <div className="profile-sections">
        <div className="profile-section">
          <h2>📋 Informations personnelles</h2>
          <div className="profile-info">
            <div className="info-row">
              <span className="label">Nom complet:</span>
              <span className="value">{userInfo?.name || 'Non renseigné'}</span>
            </div>
            <div className="info-row">
              <span className="label">Nom d'utilisateur:</span>
              <span className="value">{userInfo?.preferred_username}</span>
            </div>
            <div className="info-row">
              <span className="label">Email:</span>
              <span className="value">{userInfo?.email || 'Non renseigné'}</span>
            </div>
            <div className="info-row">
              <span className="label">Email vérifié:</span>
              <span className="value">
                {userInfo?.email_verified ? '✅ Oui' : '❌ Non'}
              </span>
            </div>
            <div className="info-row">
              <span className="label">Prénom:</span>
              <span className="value">{userInfo?.given_name || 'Non renseigné'}</span>
            </div>
            <div className="info-row">
              <span className="label">Nom de famille:</span>
              <span className="value">{userInfo?.family_name || 'Non renseigné'}</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>🎭 Rôles et permissions</h2>
          <div className="profile-info">
            <div className="info-row">
              <span className="label">Rôles Realm:</span>
              <span className="value">
                {userInfo?.realm_access?.roles?.filter(r => 
                  !r.startsWith('default-') && r !== 'offline_access' && r !== 'uma_authorization'
                ).join(', ') || 'Aucun'}
              </span>
            </div>
            <div className="info-row">
              <span className="label">Rôles Client:</span>
              <span className="value">
                {userInfo?.resource_access?.['myapp-client']?.roles?.join(', ') || 'Aucun'}
              </span>
            </div>
          </div>
          <div className="roles-badges">
            {userInfo?.realm_access?.roles?.includes('admin') && (
              <span className="badge badge-admin">👑 Administrateur</span>
            )}
            {userInfo?.realm_access?.roles?.includes('manager') && (
              <span className="badge badge-manager">📊 Manager</span>
            )}
            {userInfo?.realm_access?.roles?.includes('user') && (
              <span className="badge badge-user">👤 Utilisateur</span>
            )}
          </div>
        </div>

        <div className="profile-section">
          <h2>🔐 Informations de sécurité</h2>
          <div className="profile-info">
            <div className="info-row">
              <span className="label">ID Utilisateur:</span>
              <span className="value mono">{userInfo?.sub}</span>
            </div>
            <div className="info-row">
              <span className="label">Session ID:</span>
              <span className="value mono">{userInfo?.session_state || 'N/A'}</span>
            </div>
            <div className="info-row">
              <span className="label">Issuer:</span>
              <span className="value mono">{userInfo?.iss}</span>
            </div>
            <div className="info-row">
              <span className="label">Audience:</span>
              <span className="value mono">{userInfo?.aud}</span>
            </div>
          </div>
        </div>

        {profile?.user && (
          <div className="profile-section">
            <h2>📊 Données du profil API</h2>
            <pre className="api-data">{JSON.stringify(profile, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
