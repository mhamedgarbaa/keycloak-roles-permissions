# 🚀 Guide Frontend - Application Keycloak

## ✅ Frontend démarré avec succès !

L'application React est maintenant accessible sur : **http://localhost:5173/**

## 📋 Ce qui a été créé

### Structure des composants
```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx        # 🔐 Page de connexion
│   │   ├── Dashboard.jsx    # 🏠 Tableau de bord
│   │   ├── Profile.jsx      # 👤 Profil utilisateur
│   │   ├── Reports.jsx      # 📊 Gestion des rapports (Manager)
│   │   ├── Users.jsx        # 👥 Gestion des utilisateurs (Admin)
│   │   └── Navbar.jsx       # 🧭 Barre de navigation
│   ├── App.jsx              # 🎯 Composant principal
│   ├── App.css              # 🎨 Styles globaux
│   ├── keycloak.js          # 🔑 Configuration Keycloak
│   └── api.js               # 🌐 Client API Axios
├── public/
│   └── silent-check-sso.html # 🔒 SSO silencieux
└── package.json
```

## 🎯 Fonctionnalités implémentées

### 1. **Authentification Keycloak** 🔐
- Connexion via Keycloak (check-sso)
- PKCE (Proof Key for Code Exchange)
- Silent SSO check
- Gestion automatique des tokens
- Déconnexion

### 2. **Dashboard** 🏠
- Affichage des informations utilisateur
- Badges de rôles (User, Manager, Admin)
- Cartes d'accès rapide aux fonctionnalités
- Statistiques utilisateur

### 3. **Profil** 👤
- Informations personnelles
- Rôles et permissions (Realm + Client)
- Informations de sécurité (sub, session_id, iss, aud)
- Données complètes du token

### 4. **Rapports (Manager)** 📊
- Liste des rapports
- Création de nouveau rapport
- Modification de rapport
- Suppression de rapport
- Gestion d'équipe

### 5. **Utilisateurs (Admin)** 👥
- Liste de tous les utilisateurs
- Statistiques (Total, Admins, Managers, Users)
- Création d'utilisateur
- Modification d'utilisateur
- Suppression d'utilisateur
- Changement de rôle en temps réel

### 6. **Navigation** 🧭
- Barre de navigation responsive
- Affichage conditionnel selon les rôles
- Nom d'utilisateur affiché
- Bouton de déconnexion

## 🔧 Configuration actuelle

### Keycloak
- **URL**: http://localhost:8080
- **Realm**: MyApp
- **Client ID**: myapp-client
- **Client Secret**: DxYCHywmNXg6GBdZ76amTdgZQ6V4Ic9v

### API Backend
- **URL**: http://localhost:3000
- **Routes**: /api/*

### Frontend
- **URL**: http://localhost:5173
- **Framework**: React 18.3.1
- **Build tool**: Vite 6.0.1
- **Router**: React Router DOM 6.22.0

## 🎨 Design

Le frontend utilise un design moderne avec :
- **Gradient principal**: #667eea → #764ba2 (violet/bleu)
- **Cartes avec ombres** et effets de survol
- **Responsive design** pour mobile/tablette/desktop
- **Badges colorés** pour les rôles
- **Animations** de transition
- **Scrollbar personnalisée**

## 🧪 Tester l'application

### 1. Accéder à l'application
```
http://localhost:5173
```

### 2. Se connecter
**Utilisateur Manager existant** :
- Username: `sinda`
- Password: `1234`
- Rôles: `user`, `manager`

### 3. Pages accessibles pour sinda (Manager)
- ✅ Dashboard: http://localhost:5173/
- ✅ Profil: http://localhost:5173/profile
- ✅ Rapports: http://localhost:5173/reports
- ❌ Utilisateurs: Accès refusé (nécessite rôle admin)

### 4. Créer un utilisateur Admin
Pour tester la page Utilisateurs, créez un admin dans Keycloak :

1. Ouvrir Keycloak Admin: http://localhost:8080
2. Aller dans **Users** → **Add user**
3. Remplir :
   - Username: `admin.user`
   - Email: `admin@example.com`
   - Email Verified: **ON**
4. Créer l'utilisateur
5. Onglet **Credentials** → Set Password:
   - Password: `admin123`
   - Temporary: **OFF**
6. Onglet **Role mapping** → **Assign role**:
   - Ajouter les rôles: `user`, `manager`, `admin`
7. Se déconnecter de l'application
8. Se reconnecter avec `admin.user` / `admin123`
9. Maintenant accès à toutes les pages !

## 📱 Parcours utilisateur

### Nouveau visiteur
1. **Page de connexion** s'affiche automatiquement
2. Clic sur "Se connecter avec Keycloak"
3. Redirection vers Keycloak
4. Saisie des identifiants
5. Retour à l'application → **Dashboard**

### Utilisateur connecté
1. **Navbar** affiche le nom et les liens
2. **Dashboard** montre les cartes selon les rôles
3. Navigation fluide entre les pages
4. **Déconnexion** via le bouton dans la navbar

## 🔄 Gestion automatique des tokens

Le fichier `api.js` gère automatiquement :
- ✅ Ajout du token Bearer à chaque requête
- ✅ Rafraîchissement automatique du token si expiré
- ✅ Gestion des erreurs 401
- ✅ Déconnexion si le refresh échoue

## 🐛 Résolution de problèmes

### Le frontend ne démarre pas
```bash
cd frontend
npm install
npm run dev
```

### Erreur de connexion Keycloak
- Vérifier que Keycloak fonctionne : http://localhost:8080
- Vérifier la configuration dans `frontend/src/keycloak.js`
- Vérifier que le client `myapp-client` existe

### Erreurs API
- Vérifier que le backend fonctionne : http://localhost:3000
- Vérifier les logs du backend dans le terminal
- Vérifier le token dans la console du navigateur

### Page blanche
- Ouvrir la console du navigateur (F12)
- Regarder les erreurs
- Vérifier que tous les composants sont bien créés

## 📂 Fichiers clés

### `App.jsx`
Point d'entrée principal avec :
- Initialisation Keycloak
- Gestion de l'état d'authentification
- Routing avec React Router
- Protection des routes par rôle

### `keycloak.js`
Configuration du client Keycloak

### `api.js`
Client Axios configuré avec :
- baseURL vers le backend
- Intercepteurs pour les tokens
- Gestion des erreurs

### Composants
Chaque composant est autonome avec :
- Son propre fichier JSX
- Son propre fichier CSS
- Ses propres appels API

## 🎯 Prochaines étapes

1. **Tester avec l'utilisateur sinda** ✅
   - Dashboard, Profile, Reports

2. **Créer un utilisateur admin** 📝
   - Tester la page Users

3. **Personnaliser le design** 🎨
   - Modifier les couleurs dans les fichiers CSS
   - Ajouter votre logo

4. **Ajouter des fonctionnalités** ➕
   - Gestion des paramètres
   - Notifications
   - Recherche d'utilisateurs
   - Filtres sur les rapports

5. **Production** 🚀
   - Build: `npm run build`
   - Déployer le dossier `dist/`

## 🌐 Accès rapide

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Keycloak Admin**: http://localhost:8080
- **Documentation API**: Voir DOCUMENTATION.md

## 📚 Technologies utilisées

- **React 18.3.1** - UI Library
- **Vite 6.0.1** - Build tool
- **React Router DOM 6.22.0** - Routing
- **Keycloak-js 25.0.0** - Authentication
- **Axios 1.6.7** - HTTP client

---

✅ **Tout est prêt ! L'application frontend est opérationnelle.**

Ouvrez http://localhost:5173 et connectez-vous avec `sinda` / `1234` ! 🎉
