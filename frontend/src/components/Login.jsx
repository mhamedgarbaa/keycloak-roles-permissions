import './Login.css';

function Login({ onLogin }) {
  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🔐 Keycloak Authentication</h1>
          <p>Application de gestion des rôles et permissions</p>
        </div>
        <div className="login-body">
          <p className="login-description">
            Connectez-vous avec votre compte Keycloak pour accéder à l'application
          </p>
          <button onClick={onLogin} className="btn-login">
            <span>🔑</span> Se connecter avec Keycloak
          </button>
        </div>
        <div className="login-footer">
          <p>Secured by Keycloak</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
