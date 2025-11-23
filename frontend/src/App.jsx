import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Reports from './components/Reports';
import Users from './components/Users';
import keycloak from './keycloak';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [keycloakReady, setKeycloakReady] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    keycloak.init({ 
      onLoad: 'check-sso',
      checkLoginIframe: false
    }).then((authenticated) => {
      console.log('Keycloak initialized. Authenticated:', authenticated);
      setAuthenticated(authenticated);
      setKeycloakReady(true);
      
      if (authenticated) {
        keycloak.loadUserInfo().then((userInfo) => {
          console.log('User info loaded:', userInfo);
          setUserInfo(userInfo);
        }).catch(err => {
          console.error('Error loading user info:', err);
        });
      }
    }).catch((error) => {
      console.error('Keycloak init failed:', error);
      setKeycloakReady(true); // Set ready anyway to show error
    });
  }, []);

  const hasRole = (role) => {
    return keycloak.hasRealmRole(role) || keycloak.hasResourceRole(role, 'myapp-client');
  };

  if (!keycloakReady) {
    return (
      <div className="loading">
        <h2>🔐 Chargement de Keycloak...</h2>
      </div>
    );
  }

  if (!authenticated) {
    return <Login onLogin={() => keycloak.login()} />;
  }

  const handleLogout = () => {
    keycloak.logout({ 
      redirectUri: 'http://localhost:5173/' 
    }).then(() => {
      console.log('Logout successful');
    }).catch((error) => {
      console.error('Logout failed:', error);
      // Force reload as fallback
      window.location.href = 'http://localhost:5173/';
    });
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar 
          userInfo={userInfo} 
          onLogout={handleLogout}
          hasRole={hasRole}
        />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Dashboard userInfo={userInfo} hasRole={hasRole} />} />
            <Route path="/profile" element={<Profile userInfo={userInfo} />} />
            {hasRole('manager') && (
              <Route path="/reports" element={<Reports />} />
            )}
            {hasRole('admin') && (
              <Route path="/users" element={<Users />} />
            )}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
