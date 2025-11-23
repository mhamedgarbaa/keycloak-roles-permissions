# 📚 Documentation Complète - Keycloak Authentication System

![Keycloak](https://img.shields.io/badge/Keycloak-23.0+-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18.3-61DAFB)
![License](https://img.shields.io/badge/license-MIT-blue)

**Application full-stack complète** avec authentification Keycloak, API REST Node.js/Express sécurisée, et interface React moderne avec gestion des rôles et permissions.

---

## 📑 Table des Matières

1. [Introduction](#-introduction)
2. [Architecture](#-architecture)
3. [Installation Rapide](#-installation-rapide)
4. [Configuration Keycloak](#-configuration-keycloak)
5. [Backend API](#-backend-api)
6. [Frontend React](#-frontend-react)
7. [Tests](#-tests)
8. [Dépannage](#-dépannage)
9. [Déploiement](#-déploiement)
10. [Changelog](#-changelog)

---

# 🎯 Introduction

## Présentation

Ce projet est une **application full-stack complète** démontrant l'intégration de Keycloak pour l'authentification et l'autorisation. Il comprend :

### Backend
- API REST Express.js avec 20+ endpoints
- Validation JWT avec RS256
- 3 niveaux de rôles (User, Manager, Admin)
- Middleware de sécurité réutilisable

### Frontend
- Interface React moderne et responsive
- Authentification SSO avec Keycloak
- Dashboard personnalisé par rôle
- CRUD complet pour rapports et utilisateurs

### Sécurité
- Tokens JWT signés avec RS256
- PKCE pour OAuth 2.0
- Refresh automatique des tokens
- Protection CORS et CSRF

## Fonctionnalités

### ✨ Backend API
- ✅ **Authentification JWT** avec Keycloak (OAuth 2.0 / OpenID Connect)
- ✅ **20+ endpoints REST** sécurisés organisés par rôle
- ✅ **Validation RS256** des tokens JWT avec clés publiques
- ✅ **3 niveaux de rôles** : User, Manager, Admin
- ✅ **Middleware de sécurité** réutilisable
- ✅ **CORS configuré** pour le frontend

### 🎨 Frontend React
- ✅ **Interface moderne** avec design Material et animations
- ✅ **SSO Keycloak** avec flux PKCE sécurisé
- ✅ **Dashboard personnalisé** selon les rôles utilisateur
- ✅ **Gestion des rapports** (CRUD complet pour managers)
- ✅ **Gestion des utilisateurs** (administration complète)
- ✅ **Responsive design** mobile/tablette/desktop
- ✅ **Auto-refresh** des tokens JWT
- ✅ **Navigation sticky** avec rôles visuels

## Cas d'Usage

Ce projet est parfait pour :
- ✅ **Développeurs** apprenant Keycloak et JWT
- ✅ **Startups** ayant besoin d'authentification rapide
- ✅ **Projets étudiants** avec système de rôles
- ✅ **POC** pour démonstration client
- ✅ **Formation** en sécurité web
- ✅ **Base** pour applications SaaS

---

# 🏗️ Architecture

## Vue d'ensemble

```
┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│   React Frontend │         │  Express Backend │         │     Keycloak     │
│   (Port 5173)    │────────▶│   (Port 3000)    │────────▶│   (Port 8080)    │
│                  │  API    │                  │  Auth   │                  │
│  • Dashboard     │  Calls  │  • JWT Verify    │  Flow   │  • OAuth 2.0     │
│  • Profile       │         │  • Role Check    │         │  • User Mgmt     │
│  • Reports       │         │  • CRUD APIs     │         │  • SSO           │
│  • Users Admin   │         │  • CORS          │         │  • Roles         │
└──────────────────┘         └──────────────────┘         └──────────────────┘
```

## Flux d'authentification

1. **Frontend** : L'utilisateur accède à http://localhost:5173
2. **Keycloak Init** : Vérification de la session SSO (`check-sso`)
3. **Redirection Login** : Si non authentifié, affichage du composant Login
4. **Authentification** : L'utilisateur clique sur "Se connecter avec Keycloak"
5. **Keycloak Auth** : Redirection vers la page de connexion Keycloak
6. **Token Generation** : Après authentification, Keycloak génère un JWT
7. **Callback** : Retour au frontend avec le token
8. **API Calls** : Chaque appel API inclut le token JWT dans le header
9. **Token Verification** : Le backend vérifie le token avec la clé publique
10. **Response** : Le backend retourne les données si le token est valide

## Structure du projet

```
keycloack/
├── app/                              # Backend Node.js/Express
│   ├── src/
│   │   ├── config/
│   │   │   └── keycloak.js          # Configuration Keycloak
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT verify + role checking
│   │   ├── routes/
│   │   │   ├── public.js            # Routes publiques
│   │   │   ├── user.js              # Routes utilisateur
│   │   │   ├── manager.js           # Routes manager (rapports)
│   │   │   └── admin.js             # Routes admin (users)
│   │   └── index.js                 # Point d'entrée Express
│   ├── package.json
│   └── .env                         # Variables d'environnement
│
├── frontend/                         # Frontend React
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx            # Page de connexion
│   │   │   ├── Dashboard.jsx        # Tableau de bord
│   │   │   ├── Profile.jsx          # Profil utilisateur
│   │   │   ├── Reports.jsx          # Gestion rapports (Manager)
│   │   │   ├── Users.jsx            # Gestion users (Admin)
│   │   │   └── Navbar.jsx           # Navigation
│   │   ├── App.jsx                  # App principale + routing
│   │   ├── keycloak.js              # Config Keycloak client
│   │   └── api.js                   # Axios avec intercepteurs
│   ├── public/
│   │   └── silent-check-sso.html    # SSO silencieux
│   └── package.json
│
└── docs/                             # Documentation
    ├── COMPLETE_DOCUMENTATION.md     # Ce fichier
    ├── CHANGELOG.md                  # Historique versions
    └── LICENSE                       # Licence MIT
```

---

# 🚀 Installation Rapide

## Prérequis

Avant de commencer, assurez-vous d'avoir :
- **Node.js** 18+ ([télécharger](https://nodejs.org/))
- **Keycloak** 23.0+ ([télécharger](https://www.keycloak.org/downloads))
- **Git** (optionnel)

## Installation en 10 minutes

### 1️⃣ Cloner le projet

```bash
git clone <votre-repo>
cd keycloack
```

### 2️⃣ Démarrer Keycloak

**Windows** :
```bash
cd keycloak-23.0.0
bin\kc.bat start-dev
```

**Linux/Mac** :
```bash
cd keycloak-23.0.0
bin/kc.sh start-dev
```

Attendez que le message "Keycloak started in XXXms" apparaisse, puis :
1. Ouvrir http://localhost:8080
2. Créer l'admin initial (admin/admin recommandé)

### 3️⃣ Configurer Keycloak

Voir la section [Configuration Keycloak](#-configuration-keycloak) complète ci-dessous.

### 4️⃣ Installer le Backend

```bash
cd app
npm install
```

Créer le fichier `.env` :
```env
PORT=3000
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=MyApp
KEYCLOAK_CLIENT_ID=myapp-client
KEYCLOAK_CLIENT_SECRET=votre-secret-ici
```

Démarrer le backend :
```bash
npm start
```

Le backend devrait afficher :
```
✅ Server running on http://localhost:3000
✅ Keycloak URL: http://localhost:8080
✅ Realm: MyApp
```

### 5️⃣ Installer le Frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend devrait démarrer sur http://localhost:5173

### 6️⃣ Tester l'application

1. Ouvrir http://localhost:5173
2. Cliquer sur "Se connecter avec Keycloak"
3. Utiliser les identifiants : **sinda** / **1234** (si configuré)
4. Explorer le dashboard ! 🎉

---

# 🔐 Configuration Keycloak

## Étape 1 : Créer le Realm

1. **Accéder à Keycloak Admin** : http://localhost:8080
2. **Se connecter** avec admin/admin
3. Cliquer sur **"Create realm"** (en haut à gauche)
4. **Realm name** : `MyApp`
5. **Enabled** : ON
6. Cliquer **Create**

## Étape 2 : Créer le Client

1. Menu **Clients** → **Create client**
2. **Client ID** : `myapp-client`
3. **Client type** : OpenID Connect
4. **Next**

### Capability config
- **Client authentication** : ON (pour le backend)
- **Authorization** : OFF
- **Standard flow** : ON ✅
- **Direct access grants** : ON ✅
- **Implicit flow** : OFF
- **Service accounts roles** : OFF
- **Next**

### Access settings
```
Root URL: http://localhost:5173
Home URL: http://localhost:5173
Valid redirect URIs: 
  • http://localhost:5173/*
  • http://localhost:3000/*
Valid post logout redirect URIs: 
  • http://localhost:5173/
  • http://localhost:5173/*
Web origins: 
  • *
  • http://localhost:5173
  • http://localhost:3000
```

4. **Save**

### Récupérer le Client Secret

1. Onglet **Credentials**
2. Copier le **Client secret**
3. Le coller dans `app/.env` → `KEYCLOAK_CLIENT_SECRET=...`

## Étape 3 : Créer les Rôles

### Rôles Realm
1. Menu **Realm roles** → **Create role**
2. Créer 3 rôles :
   - **user** (Description: Utilisateur standard)
   - **manager** (Description: Manager avec accès rapports)
   - **admin** (Description: Administrateur complet)
3. Cliquer **Save** pour chaque rôle

### Rôles Client (optionnel)
1. Menu **Clients** → **myapp-client** → **Roles**
2. Créer les mêmes rôles : user, manager, admin

## Étape 4 : Créer un Utilisateur Test

### Créer l'utilisateur
1. Menu **Users** → **Add user**
2. **Username** : `sinda`
3. **Email** : `sinda@gmail.com`
4. **First name** : Sinda
5. **Last name** : Manager
6. **Email verified** : ON ✅
7. **Create**

### Définir le mot de passe
1. Onglet **Credentials** → **Set password**
2. **Password** : `1234`
3. **Password confirmation** : `1234`
4. **Temporary** : OFF ❌ (important !)
5. **Save** → Confirmer

### Assigner les rôles
1. Onglet **Role mapping** → **Assign role**
2. **Filter by realm roles**
3. Cocher : **user** et **manager**
4. **Assign**

### Résultat
L'utilisateur **sinda** peut maintenant :
- ✅ Se connecter avec sinda/1234
- ✅ Accéder au Dashboard (rôle user)
- ✅ Accéder aux Rapports (rôle manager)
- ❌ Accéder aux Utilisateurs (pas de rôle admin)

## Étape 5 : Créer un Admin (optionnel)

Répéter l'étape 4 avec :
- **Username** : `admin.user`
- **Password** : `admin123`
- **Rôles** : user, manager, **admin**

---

# ⚙️ Backend API

## Configuration

### Variables d'environnement (.env)

```env
PORT=3000
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=MyApp
KEYCLOAK_CLIENT_ID=myapp-client
KEYCLOAK_CLIENT_SECRET=DxYCHywmNXg6GBdZ76amTdgZQ6V4Ic9v
```

### Structure

```javascript
app/
├── src/
│   ├── config/
│   │   └── keycloak.js       // Config centralisée
│   ├── middleware/
│   │   └── auth.js           // verifyToken, hasRole, hasAnyRole
│   ├── routes/
│   │   ├── public.js         // Routes sans auth
│   │   ├── user.js           // Rôle: user
│   │   ├── manager.js        // Rôle: manager
│   │   └── admin.js          // Rôle: admin
│   └── index.js              // Point d'entrée
└── package.json
```

## Endpoints API

### Public (Sans authentification)

```http
GET /api/public/health
Response: { status: "ok", timestamp: "..." }

GET /api/public/info
Response: { message: "API publique", version: "1.0.0" }
```

### User (Rôle: user)

```http
GET /api/user/profile
Headers: Authorization: Bearer <token>
Response: { message: "Profil utilisateur", user: {...} }

GET /api/user/dashboard
Response: { message: "Dashboard utilisateur", data: [...] }

GET /api/user/settings
Response: { message: "Paramètres utilisateur", settings: {...} }
```

### Manager (Rôle: manager)

```http
GET /api/manager/reports
Response: { reports: [{id, title, content, createdAt}, ...] }

POST /api/manager/reports
Body: { title: "...", content: "..." }
Response: { message: "Rapport créé", report: {...} }

PUT /api/manager/reports/:id
Body: { title: "...", content: "..." }
Response: { message: "Rapport mis à jour" }

DELETE /api/manager/reports/:id
Response: { message: "Rapport supprimé" }

GET /api/manager/team
Response: { message: "Équipe du manager", team: [...] }
```

### Admin (Rôle: admin)

```http
GET /api/admin/users
Response: { users: [{id, username, email, role}, ...] }

POST /api/admin/users
Body: { username: "...", email: "...", role: "user" }
Response: { message: "Utilisateur créé", user: {...} }

PUT /api/admin/users/:id
Body: { username: "...", email: "...", role: "..." }
Response: { message: "Utilisateur mis à jour" }

DELETE /api/admin/users/:id
Response: { message: "Utilisateur supprimé" }

POST /api/admin/users/:id/roles
Body: { role: "manager" }
Response: { message: "Rôle assigné" }

GET /api/admin/stats
Response: { 
  totalUsers: 10, 
  adminCount: 2, 
  managerCount: 3, 
  userCount: 5 
}
```

## Middleware d'authentification

### verifyToken
Vérifie le token JWT et extrait les informations utilisateur.

```javascript
const { verifyToken } = require('./middleware/auth');

router.get('/profile', verifyToken, (req, res) => {
  // req.user contient les infos du token
  res.json({ user: req.user });
});
```

### hasRole
Vérifie qu'un utilisateur a un rôle spécifique.

```javascript
const { verifyToken, hasRole } = require('./middleware/auth');

router.get('/admin', verifyToken, hasRole('admin'), (req, res) => {
  res.json({ message: "Accès admin" });
});
```

### hasAnyRole
Vérifie qu'un utilisateur a au moins un des rôles spécifiés.

```javascript
const { verifyToken, hasAnyRole } = require('./middleware/auth');

router.get('/data', verifyToken, hasAnyRole(['manager', 'admin']), (req, res) => {
  res.json({ data: [...] });
});
```

## Démarrer le Backend

```bash
cd app
npm install
npm start
```

Le serveur démarre sur http://localhost:3000

---

# 🎨 Frontend React

## Technologies

- **React** 18.3 - UI Library
- **Vite** 6.0 - Build tool ultra-rapide
- **React Router DOM** 6.22 - Routing
- **Keycloak-js** 25.0 - Client Keycloak
- **Axios** 1.6 - HTTP client

## Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx + Login.css
│   │   ├── Dashboard.jsx + Dashboard.css
│   │   ├── Profile.jsx + Profile.css
│   │   ├── Reports.jsx + Reports.css
│   │   ├── Users.jsx + Users.css
│   │   └── Navbar.jsx + Navbar.css
│   ├── App.jsx + App.css
│   ├── keycloak.js
│   ├── api.js
│   └── main.jsx
├── public/
│   └── silent-check-sso.html
└── package.json
```

## Composants

### Login
Page de connexion avec bouton Keycloak.

**Fonctionnalités** :
- Design moderne avec gradient
- Bouton "Se connecter avec Keycloak"
- Redirection automatique vers Keycloak

### Dashboard
Tableau de bord personnalisé selon les rôles.

**Fonctionnalités** :
- Cartes d'accès rapide (Profil, Rôles, Rapports, Users)
- Affichage conditionnel selon les permissions
- Badges de rôles visuels
- Statistiques utilisateur

### Profile
Affichage complet du profil utilisateur.

**Fonctionnalités** :
- Informations personnelles
- Rôles Realm et Client
- Informations de sécurité (token)
- Avatar généré automatiquement

### Reports (Manager uniquement)
Gestion CRUD complète des rapports.

**Fonctionnalités** :
- Liste des rapports
- Création de nouveau rapport
- Modification de rapport existant
- Suppression de rapport
- Gestion d'équipe

### Users (Admin uniquement)
Administration des utilisateurs.

**Fonctionnalités** :
- Liste de tous les utilisateurs
- Statistiques (Total, Admins, Managers, Users)
- Création d'utilisateur
- Modification d'utilisateur
- Suppression d'utilisateur
- Changement de rôle en temps réel (select)

### Navbar
Barre de navigation sticky.

**Fonctionnalités** :
- Navigation contextuelle selon les rôles
- Affichage du nom d'utilisateur
- Bouton de déconnexion
- Design responsive

## Configuration

### keycloak.js
Configuration du client Keycloak pour le frontend.

```javascript
import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'MyApp',
  clientId: 'myapp-client'
});

export default keycloak;
```

### api.js
Client Axios avec intercepteurs pour les tokens.

```javascript
import axios from 'axios';
import keycloak from './keycloak';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

// Request interceptor : Ajoute le token
api.interceptors.request.use(config => {
  if (keycloak.token) {
    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }
  return config;
});

// Response interceptor : Refresh le token si expiré
api.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
      try {
        await keycloak.updateToken(30);
        error.config.headers.Authorization = `Bearer ${keycloak.token}`;
        return axios(error.config);
      } catch {
        keycloak.logout();
      }
    }
    return Promise.reject(error);
  }
);

export default api;
```

## Démarrer le Frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend démarre sur http://localhost:5173

---

# 🧪 Tests

## Tests manuels avec curl

### 1. Obtenir un token

```bash
curl -X POST http://localhost:8080/realms/MyApp/protocol/openid-connect/token \
  -d "client_id=myapp-client" \
  -d "client_secret=VOTRE_SECRET" \
  -d "grant_type=password" \
  -d "username=sinda" \
  -d "password=1234"
```

**Réponse** :
```json
{
  "access_token": "eyJhbGciOiJSUzI1NiIs...",
  "expires_in": 300,
  "refresh_expires_in": 1800,
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "Bearer"
}
```

### 2. Tester les endpoints

```bash
# Copier le access_token
export TOKEN="eyJhbGciOiJSUzI1NiIs..."

# Public (sans token)
curl http://localhost:3000/api/public/health

# User
curl http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer $TOKEN"

# Manager
curl http://localhost:3000/api/manager/reports \
  -H "Authorization: Bearer $TOKEN"

# Admin (devrait échouer pour sinda)
curl http://localhost:3000/api/admin/users \
  -H "Authorization: Bearer $TOKEN"
```

## Script automatisé (Windows)

Fichier `test-api.bat` :

```batch
@echo off
echo ===== Test API Keycloak =====

echo.
echo 1. Obtention du token...
curl -X POST http://localhost:8080/realms/MyApp/protocol/openid-connect/token ^
  -d "client_id=myapp-client" ^
  -d "client_secret=VOTRE_SECRET" ^
  -d "grant_type=password" ^
  -d "username=sinda" ^
  -d "password=1234" > token.json

echo.
echo 2. Test endpoint public...
curl http://localhost:3000/api/public/health

echo.
echo 3. Test avec token...
:: Extraire le token et faire les tests
:: (À compléter selon vos besoins)

pause
```

## Tests Frontend

### Test manuel complet

1. **Connexion**
   - Aller sur http://localhost:5173
   - Cliquer "Se connecter avec Keycloak"
   - Se connecter avec sinda/1234
   - Vérifier redirection vers Dashboard

2. **Dashboard**
   - Vérifier affichage des cartes
   - Vérifier badges de rôles (Manager, User)
   - Vérifier liens conditionnels

3. **Profile**
   - Cliquer sur "Profil" dans la navbar
   - Vérifier affichage des informations
   - Vérifier rôles Realm et Client

4. **Reports (Manager)**
   - Cliquer sur "Rapports"
   - Créer un nouveau rapport
   - Modifier un rapport existant
   - Supprimer un rapport

5. **Déconnexion**
   - Cliquer sur "Déconnexion"
   - Vérifier retour à la page de connexion

---

# 🔧 Dépannage

## Problèmes fréquents

### 1. Frontend bloqué sur "Chargement de Keycloak..."

**Cause** : Configuration Keycloak incomplète

**Solution** :
1. Ouvrir Keycloak Admin → Clients → myapp-client
2. Vérifier **Valid redirect URIs** : `http://localhost:5173/*`
3. Vérifier **Web origins** : `*` ou `http://localhost:5173`
4. **Client authentication** : OFF (pour frontend public)
5. **Standard flow** : ON
6. Sauvegarder et rafraîchir le navigateur

### 2. Erreur "Invalid parameter: redirect_uri"

**Cause** : URI non autorisée dans Keycloak

**Solution** :
1. Keycloak Admin → Clients → myapp-client → Settings
2. Ajouter dans **Valid redirect URIs** : 
   - `http://localhost:5173/*`
   - `http://localhost:3000/*`
3. Ajouter dans **Valid post logout redirect URIs** :
   - `http://localhost:5173/`
   - `http://localhost:5173/*`
4. **Save**

### 3. Déconnexion ne fonctionne pas

**Cause** : Post logout redirect URI non configurée

**Solution** :
1. Vérifier dans Keycloak : **Valid post logout redirect URIs**
2. Doit contenir : `http://localhost:5173/`
3. Dans le code, vérifier : `keycloak.logout({ redirectUri: 'http://localhost:5173/' })`

### 4. CORS Error

**Cause** : Web origins non configuré

**Solution** :
1. Keycloak Admin → Clients → myapp-client
2. **Web origins** : `*` ou ajouter explicitement :
   - `http://localhost:5173`
   - `http://localhost:3000`

### 5. Token invalide / Expired

**Cause** : Token expiré (durée de vie par défaut : 5 minutes)

**Solution** :
- Le frontend refresh automatiquement avec `api.js` interceptors
- Si ça ne marche pas, se déconnecter et reconnecter
- Ou augmenter la durée dans Keycloak : Realm settings → Tokens → Access Token Lifespan

### 6. Port déjà utilisé

**Erreur** : `EADDRINUSE: address already in use :::3000`

**Solution Windows** :
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Solution Linux/Mac** :
```bash
lsof -ti:3000 | xargs kill -9
```

### 7. Keycloak ne démarre pas

**Cause** : Port 8080 déjà utilisé ou Java non installé

**Solution** :
1. Vérifier Java : `java -version` (requis : Java 11+)
2. Changer le port : `kc.bat start-dev --http-port=8081`
3. Mettre à jour les URLs dans `.env` et `keycloak.js`

### 8. Module not found

**Erreur** : `Cannot find module 'express'`

**Solution** :
```bash
cd app  # ou frontend
rm -rf node_modules package-lock.json
npm install
```

## Logs utiles

### Frontend (Console navigateur - F12)

```javascript
// Keycloak logs
console.log('Keycloak initialized:', keycloak.authenticated);
console.log('User info:', keycloak.tokenParsed);
console.log('Token:', keycloak.token);

// API logs
console.log('API Response:', response.data);
```

### Backend

```javascript
// Dans middleware/auth.js
console.log('Token reçu:', token);
console.log('Token décodé:', decoded);
console.log('Rôles utilisateur:', decoded.realm_access?.roles);
```

---

# 🚀 Déploiement

## Backend

### 1. Variables d'environnement production

```env
PORT=3000
NODE_ENV=production
KEYCLOAK_URL=https://keycloak.votre-domaine.com
KEYCLOAK_REALM=MyApp
KEYCLOAK_CLIENT_ID=myapp-client
KEYCLOAK_CLIENT_SECRET=secret-production
```

### 2. Build (si applicable)

```bash
cd app
npm install --production
```

### 3. Démarrer avec PM2

```bash
npm install -g pm2
pm2 start src/index.js --name keycloak-api
pm2 save
pm2 startup
```

### 4. Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name api.votre-domaine.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Frontend

### 1. Build

```bash
cd frontend
npm run build
```

Cela crée un dossier `dist/` avec les fichiers optimisés.

### 2. Mettre à jour les URLs

Dans `src/keycloak.js` et `src/api.js`, utiliser les URLs de production :

```javascript
// keycloak.js
const keycloak = new Keycloak({
  url: 'https://keycloak.votre-domaine.com',
  realm: 'MyApp',
  clientId: 'myapp-client'
});

// api.js
const api = axios.create({
  baseURL: 'https://api.votre-domaine.com/api'
});
```

### 3. Déployer sur serveur web

#### Option A : Nginx

```nginx
server {
    listen 80;
    server_name app.votre-domaine.com;
    root /var/www/keycloak-app/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### Option B : Vercel / Netlify

1. Connecter le repo GitHub
2. Build command : `npm run build`
3. Output directory : `dist`
4. Configurer les variables d'environnement

## Keycloak

### 1. Base de données

Par défaut, Keycloak utilise H2 (développement uniquement). En production, utiliser PostgreSQL ou MySQL.

**PostgreSQL** :

```bash
# Éditer conf/keycloak.conf
db=postgres
db-username=keycloak
db-password=password
db-url=jdbc:postgresql://localhost/keycloak
```

### 2. HTTPS

```bash
kc.sh start --https-certificate-file=/path/to/cert.pem \
           --https-certificate-key-file=/path/to/key.pem
```

### 3. Configuration production

```bash
kc.sh build --db=postgres
kc.sh start --optimized
```

### 4. Backup

```bash
# Export du realm
kc.sh export --dir /backup --realm MyApp

# Import
kc.sh import --dir /backup
```

---

# 📋 Changelog

## [2.0.0] - 2025-11-23

### ✨ Ajouts Majeurs

#### Frontend React
- 🎨 Interface React complète avec 6 composants
- 🔐 Authentification SSO avec Keycloak-js et PKCE
- 📊 Dashboard dynamique avec cartes par rôle
- 👤 Gestion du profil détaillée
- 📄 CRUD Rapports pour managers
- 👥 Administration utilisateurs pour admins
- 🧭 Navigation sticky avec menu conditionnel
- 🎭 Badges de rôles visuels
- 📱 Design responsive complet
- ✨ Animations CSS (slideIn, fadeIn, pulse)
- 🔄 Auto-refresh tokens JWT
- 🎨 Thème moderne gradient violet/bleu

#### Améliorations UX
- ⚡ Loading screens avec spinners animés
- 🌊 Transitions fluides entre pages
- 💳 Cartes interactives avec hover
- 📊 Statistiques visuelles pour admin
- 🎯 Navigation contextuelle par rôle

#### Configuration
- 📝 Documentation complète consolidée
- 🔧 Guides de dépannage détaillés
- 📚 Changelog complet

### 🔧 Améliorations

#### Performance
- ⚡ Build ultra-rapide avec Vite 6.0.1
- 🚀 Code splitting automatique
- 🔄 Optimisation des re-renders React

#### Sécurité
- 🔐 PKCE activé pour OAuth
- 🔒 Silent SSO check
- 🛡️ Validation tokens frontend/backend
- 🚫 Protection CSRF et CORS

### 🐛 Corrections
- ✅ Fix "Chargement de Keycloak..." infini
- ✅ Fix "Invalid parameter: redirect_uri"
- ✅ Fix déconnexion avec redirect correct
- ✅ Fix centrage du contenu
- ✅ Fix refresh des tokens expirés

## [1.0.0] - 2025-11-22

### ✨ Version Initiale

#### Backend
- 🔐 API REST Express avec Keycloak
- 🎭 3 niveaux de rôles
- 🔑 Validation JWT RS256
- 📡 20+ endpoints sécurisés
- 🛡️ Middleware d'authentification
- 🌐 CORS configuré

#### Keycloak
- 👤 Realm MyApp
- 🔐 Client myapp-client
- 🎭 Rôles : user, manager, admin
- 👨‍💻 Utilisateur test : sinda

---

# 📄 Licence

Ce projet est sous licence **MIT**. Voir [LICENSE](LICENSE) pour plus de détails.

---

# 🙏 Remerciements

- [Keycloak](https://www.keycloak.org/) - Excellent IAM open-source
- [React](https://react.dev/) - Bibliothèque UI moderne
- [Vite](https://vitejs.dev/) - Build tool ultra-rapide
- [Express](https://expressjs.com/) - Framework Node.js minimaliste

---

# 📞 Contact & Support

Pour toute question ou suggestion :
- 📧 Ouvrir une issue GitHub
- 📖 Consulter la documentation
- 🔍 Vérifier la section Dépannage

---

<div align="center">

**⭐ Si ce projet vous a été utile, n'hésitez pas à lui donner une étoile ! ⭐**

**Version 2.0.0** - Novembre 2025

</div>
