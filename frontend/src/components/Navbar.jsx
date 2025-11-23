import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ userInfo, onLogout, hasRole }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>🔐 Keycloak App</h1>
      </div>
      <div className="navbar-menu">
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/profile" className="nav-link">Profil</Link>
        {hasRole('manager') && (
          <Link to="/reports" className="nav-link">Rapports</Link>
        )}
        {hasRole('admin') && (
          <Link to="/users" className="nav-link">Utilisateurs</Link>
        )}
      </div>
      <div className="navbar-user">
        <span className="user-name">👤 {userInfo?.name || userInfo?.preferred_username}</span>
        <button onClick={onLogout} className="btn-logout">Déconnexion</button>
      </div>
    </nav>
  );
}

export default Navbar;
