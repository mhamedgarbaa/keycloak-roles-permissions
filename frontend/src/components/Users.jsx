import { useEffect, useState } from 'react';
import api from '../api';
import './Users.css';

function Users() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ username: '', email: '', role: 'user' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/users'),
      api.get('/admin/stats')
    ])
      .then(([usersRes, statsRes]) => {
        setUsers(usersRes.data.users || []);
        setStats(statsRes.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement données:', err);
        setLoading(false);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      // Update user
      api.put(`/admin/users/${editingUser.id}`, formData)
        .then(() => {
          loadData();
          resetForm();
        })
        .catch(err => console.error('Erreur modification:', err));
    } else {
      // Create new user
      api.post('/admin/users', formData)
        .then(() => {
          loadData();
          resetForm();
        })
        .catch(err => console.error('Erreur création:', err));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({ 
      username: user.username, 
      email: user.email, 
      role: user.role || 'user' 
    });
    setShowForm(true);
  };

  const handleDelete = (userId) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      api.delete(`/admin/users/${userId}`)
        .then(() => loadData())
        .catch(err => console.error('Erreur suppression:', err));
    }
  };

  const handleRoleChange = (userId, newRole) => {
    api.post(`/admin/users/${userId}/roles`, { role: newRole })
      .then(() => loadData())
      .catch(err => console.error('Erreur changement rôle:', err));
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingUser(null);
    setFormData({ username: '', email: '', role: 'user' });
  };

  if (loading) {
    return (
      <div className="loading" style={{minHeight: '400px'}}>
        <div className="loading-spinner"></div>
        <h2>Chargement des utilisateurs...</h2>
      </div>
    );
  }

  return (
    <div className="users-container">
      <div className="users-header">
        <h1>👥 Gestion des Utilisateurs</h1>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? '❌ Annuler' : '➕ Nouvel Utilisateur'}
        </button>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.totalUsers || 0}</h3>
              <p>Total Utilisateurs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👑</div>
            <div className="stat-info">
              <h3>{stats.adminCount || 0}</h3>
              <p>Administrateurs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{stats.managerCount || 0}</h3>
              <p>Managers</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-info">
              <h3>{stats.userCount || 0}</h3>
              <p>Utilisateurs</p>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="user-form-card">
          <h2>{editingUser ? '✏️ Modifier l\'utilisateur' : '➕ Créer un nouvel utilisateur'}</h2>
          <form onSubmit={handleSubmit} className="user-form">
            <div className="form-group">
              <label>Nom d'utilisateur</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                placeholder="Ex: john.doe"
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Ex: john.doe@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Rôle</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="user">👤 Utilisateur</option>
                <option value="manager">📊 Manager</option>
                <option value="admin">👑 Administrateur</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingUser ? '💾 Enregistrer' : '✅ Créer'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="users-table-container">
        <h2>Liste des utilisateurs</h2>
        {users.length === 0 ? (
          <div className="empty-state">
            <p>📭 Aucun utilisateur trouvé</p>
          </div>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom d'utilisateur</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Date création</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    <div className="user-info">
                      <span className="user-avatar">
                        {user.username?.charAt(0).toUpperCase()}
                      </span>
                      {user.username}
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      value={user.role || 'user'}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="role-select"
                    >
                      <option value="user">👤 User</option>
                      <option value="manager">📊 Manager</option>
                      <option value="admin">👑 Admin</option>
                    </select>
                  </td>
                  <td>
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : 'N/A'}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => handleEdit(user)} className="btn-edit-small">
                        ✏️
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="btn-delete-small">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Users;
