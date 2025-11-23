# 🔐 Guide Complet : Keycloak Roles & Permissions

Documentation complète pour configurer et utiliser l'authentification Keycloak avec gestion des rôles.

---

## 📑 Table des Matières

1. [Prérequis](#prérequis)
2. [Installation de Keycloak](#installation-de-keycloak)
3. [Configuration de Keycloak](#configuration-de-keycloak)
4. [Installation de l'Application](#installation-de-lapplication)
5. [Tests et Utilisation](#tests-et-utilisation)
6. [Résolution des Problèmes](#résolution-des-problèmes)

---

## 🎯 Prérequis

### Logiciels nécessaires :
- **Java JDK 11+** (pour Keycloak)
- **Node.js 18+** et npm
- **Docker** (optionnel, pour Keycloak)
- Un éditeur de code (VS Code recommandé)
- Un client HTTP (Postman, cURL, ou Thunder Client)

### Vérifier les installations :
```bash
java -version
node --version
npm --version
docker --version
```

---

## 📦 Installation de Keycloak

### Option 1 : Avec Docker (Recommandé)

#### Étape 1 : Télécharger et démarrer Keycloak
```bash
docker run -d ^
  --name keycloak ^
  -p 8080:8080 ^
  -e KEYCLOAK_ADMIN=admin ^
  -e KEYCLOAK_ADMIN_PASSWORD=admin ^
  quay.io/keycloak/keycloak:latest ^
  start-dev
```

#### Étape 2 : Vérifier que Keycloak fonctionne
Ouvrez votre navigateur : http://localhost:8080

### Option 2 : Installation manuelle

#### Étape 1 : Télécharger Keycloak
Téléchargez depuis : https://www.keycloak.org/downloads

#### Étape 2 : Extraire et démarrer
```bash
# Extraire le fichier ZIP
unzip keycloak-23.0.0.zip
cd keycloak-23.0.0

# Windows
bin\kc.bat start-dev

# Linux/Mac
./bin/kc.sh start-dev
```

#### Étape 3 : Créer un compte admin
Allez sur http://localhost:8080 et créez votre compte administrateur.

---

## ⚙️ Configuration de Keycloak

### Étape 1 : Connexion à la Console Admin

1. Ouvrez : **http://localhost:8080/admin**
2. Connectez-vous avec :
   - Username : `admin`
   - Password : `admin`

### Étape 2 : Créer un nouveau Realm

1. En haut à gauche, cliquez sur **"Master"** > **"Create Realm"**
2. Remplissez :
   - **Realm name** : `MyApp`
     - 💡 *Nom de votre domaine d'authentification*
     - 🏢 *Isolation complète : utilisateurs, rôles, clients séparés*
   - **Enabled** : ✅ ON
     - 💡 *Active le realm immédiatement*
3. Cliquez sur **"Create"**

### Étape 3 : Créer un Client

1. Menu gauche : **Clients** > **"Create client"**
2. **General Settings** :
   - **Client type** : `OpenID Connect`
     - 💡 *Protocole moderne pour authentification (OAuth 2.0 + identité)*
   - **Client ID** : `myapp-client`
     - 💡 *Identifiant unique de votre application*
     - 🔑 *Utilisé dans les requêtes pour identifier votre app*
3. Cliquez **"Next"**

4. **Capability config** :
   - **Client authentication** : ✅ ON
     - 💡 *Client "Confidential" avec secret (sécurisé)*
     - 🔒 *Nécessaire pour obtenir un Client Secret*
   - **Authorization** : ❌ OFF
     - 💡 *Permissions fines désactivées (on utilise seulement les rôles)*
   - **Authentication flow** :
     - ✅ **Standard flow** (Authorization Code)
       - 💡 *Pour frontend web avec redirection vers Keycloak*
       - 🚀 *Recommandé pour production*
     - ✅ **Direct access grants** (Resource Owner Password)
       - 💡 *Pour tests API avec username/password direct*
       - 🧪 *Pratique pour développement et curl*
5. Cliquez **"Next"**

6. **Login settings** :
   - **Root URL** : `http://localhost:3000`
     - 💡 *URL de base utilisée comme préfixe pour toutes les URLs relatives*
   - **Home URL** : `http://localhost:3000`
     - 💡 *Page d'accueil où l'utilisateur est redirigé après connexion*
   - **Valid redirect URIs** : `http://localhost:3000/*`
     - 💡 *URLs autorisées pour les redirections OAuth (callback après login)*
     - 🔒 *Le `/*` permet toutes les pages de votre app*
   - **Valid post logout redirect URIs** : `http://localhost:3000/*`
     - 💡 *URLs autorisées pour rediriger après déconnexion*
   - **Web origins** : `http://localhost:3000`
     - 💡 *Origines autorisées pour CORS (requêtes cross-origin depuis le navigateur)*
     - 🌐 *Permet à votre frontend d'appeler l'API Keycloak*
7. Cliquez **"Save"**

### Étape 4 : Récupérer le Client Secret

1. Allez dans votre client **"myapp-client"**
2. Cliquez sur l'onglet **"Credentials"**
3. Copiez le **"Client secret"** (vous en aurez besoin plus tard)
   - Exemple : `7fXxYzABcD1234567890eFgHiJkLmNoPqRsTuVwXyZ`

### Étape 5 : Créer les Rôles

#### Créer les Realm Roles :
1. Menu gauche : **Realm roles** > **"Create role"**
2. Créez les rôles suivants (un par un) :

   **Rôle 1 : user**
   - **Role name** : `user`
   - **Description** : `Utilisateur standard`
   - Cliquez **"Save"**

   **Rôle 2 : manager**
   - **Role name** : `manager`
   - **Description** : `Manager avec accès aux rapports`
   - Cliquez **"Save"**

   **Rôle 3 : admin**
   - **Role name** : `admin`
   - **Description** : `Administrateur système`
   - Cliquez **"Save"**

### Étape 6 : Créer des Utilisateurs de Test

#### Utilisateur 1 : John Doe (user)
1. Menu gauche : **Users** > **"Add user"**
2. Remplissez :
   - **Username** : `john.doe`
   - **Email** : `john.doe@example.com`
   - **First name** : `John`
   - **Last name** : `Doe`
   - **Email verified** : ✅ ON
3. Cliquez **"Create"**

4. Onglet **"Credentials"** :
   - Cliquez **"Set password"**
   - **Password** : `password123`
   - **Password confirmation** : `password123`
   - **Temporary** : ❌ OFF
   - Cliquez **"Save"**

5. Onglet **"Role mapping"** :
   - Cliquez **"Assign role"**
   - Cochez `user`
   - Cliquez **"Assign"**

#### Utilisateur 2 : Jane Manager (manager)
1. **Users** > **"Add user"**
   - **Username** : `jane.manager`
   - **Email** : `jane.manager@example.com`
   - **First name** : `Jane`
   - **Last name** : `Manager`
   - **Email verified** : ✅ ON
   - Cliquez **"Create"**

2. **Credentials** :
   - Password : `password123`
   - Temporary : ❌ OFF

3. **Role mapping** :
   - Assignez les rôles : `user` et `manager`

#### Utilisateur 3 : Bob Admin (admin)
1. **Users** > **"Add user"**
   - **Username** : `bob.admin`
   - **Email** : `bob.admin@example.com`
   - **First name** : `Bob`
   - **Last name** : `Admin`
   - **Email verified** : ✅ ON
   - Cliquez **"Create"**

2. **Credentials** :
   - Password : `password123`
   - Temporary : ❌ OFF

3. **Role mapping** :
   - Assignez les rôles : `user`, `manager`, et `admin`

---

## 💻 Installation de l'Application

### Étape 1 : Structure du projet
```
keycloack/
├── LICENSE
└── app/
    ├── package.json
    ├── .env.example
    ├── .env
    ├── .gitignore
    ├── README.md
    └── src/
        ├── index.js
        ├── config/
        │   └── keycloak.js
        ├── middleware/
        │   └── auth.js
        └── routes/
            ├── public.js
            ├── user.js
            ├── manager.js
            └── admin.js
```

### Étape 2 : Installer les dépendances
```bash
cd app
npm install
```

### Étape 3 : Configurer les variables d'environnement

1. Copiez le fichier `.env.example` :
```bash
copy .env.example .env
```

2. Éditez le fichier `.env` :
```env
# Keycloak Configuration
KEYCLOAK_URL=http://localhost:8080
KEYCLOAK_REALM=MyApp
KEYCLOAK_CLIENT_ID=myapp-client
KEYCLOAK_CLIENT_SECRET=VOTRE_CLIENT_SECRET_ICI

# Application Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_ISSUER=http://localhost:8080/realms/MyApp
```

⚠️ **Important** : Remplacez `VOTRE_CLIENT_SECRET_ICI` par le secret que vous avez copié dans Keycloak.

### Étape 4 : Démarrer l'application
```bash
npm start
```

Vous devriez voir :
```
=================================
🚀 Serveur démarré sur le port 3000
📡 http://localhost:3000
=================================
```

---

## 🧪 Tests et Utilisation

### 1. Tester les endpoints publics

#### Health Check (sans authentification)
```bash
curl http://localhost:3000/api/public/health
```

Réponse attendue :
```json
{
  "status": "OK",
  "timestamp": "2025-11-23T10:30:00.000Z",
  "service": "Keycloak Roles API",
  "version": "1.0.0"
}
```

#### Informations API (sans authentification)
```bash
curl http://localhost:3000/api/public/info
```

### 2. Obtenir un Token JWT

#### Pour John Doe (user)
```bash
curl -X POST "http://localhost:8080/realms/MyApp/protocol/openid-connect/token" ^
  -H "Content-Type: application/x-www-form-urlencoded" ^
  -d "client_id=myapp-client" ^
  -d "client_secret=VOTRE_CLIENT_SECRET" ^
  -d "username=john.doe" ^
  -d "password=password123" ^
  -d "grant_type=password"
```

Réponse :
```json
{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI...",
  "expires_in": 300,
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",
  "token_type": "Bearer"
}
```

💡 **Astuce** : Copiez le `access_token` pour les prochaines requêtes.

### 3. Tester avec un Token

#### Profil utilisateur (authentifié)
```bash
curl -H "Authorization: Bearer VOTRE_ACCESS_TOKEN" ^
  http://localhost:3000/api/user/profile
```

Réponse :
```json
{
  "message": "Profil utilisateur",
  "user": {
    "username": "john.doe",
    "email": "john.doe@example.com",
    "name": "John Doe",
    "realmRoles": ["user"],
    "clientRoles": []
  }
}
```

#### Dashboard utilisateur
```bash
curl -H "Authorization: Bearer VOTRE_ACCESS_TOKEN" ^
  http://localhost:3000/api/user/dashboard
```

### 4. Tester les permissions Manager

#### Obtenir un token pour Jane Manager
```bash
curl -X POST "http://localhost:8080/realms/MyApp/protocol/openid-connect/token" ^
  -d "client_id=myapp-client" ^
  -d "client_secret=VOTRE_CLIENT_SECRET" ^
  -d "username=jane.manager" ^
  -d "password=password123" ^
  -d "grant_type=password"
```

#### Liste des rapports (nécessite rôle manager)
```bash
curl -H "Authorization: Bearer TOKEN_JANE" ^
  http://localhost:3000/api/manager/reports
```

#### Créer un rapport
```bash
curl -X POST http://localhost:3000/api/manager/reports ^
  -H "Authorization: Bearer TOKEN_JANE" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Rapport Q1 2025\",\"type\":\"quarterly\"}"
```

### 5. Tester les permissions Admin

#### Obtenir un token pour Bob Admin
```bash
curl -X POST "http://localhost:8080/realms/MyApp/protocol/openid-connect/token" ^
  -d "client_id=myapp-client" ^
  -d "client_secret=VOTRE_CLIENT_SECRET" ^
  -d "username=bob.admin" ^
  -d "password=password123" ^
  -d "grant_type=password"
```

#### Liste des utilisateurs (nécessite rôle admin)
```bash
curl -H "Authorization: Bearer TOKEN_BOB" ^
  http://localhost:3000/api/admin/users
```

#### Créer un utilisateur
```bash
curl -X POST http://localhost:3000/api/admin/users ^
  -H "Authorization: Bearer TOKEN_BOB" ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"new.user\",\"email\":\"new@example.com\",\"name\":\"New User\",\"roles\":[\"user\"]}"
```

#### Statistiques système
```bash
curl -H "Authorization: Bearer TOKEN_BOB" ^
  http://localhost:3000/api/admin/stats
```

---

## 📊 Tableau des Endpoints et Permissions

| Méthode | Endpoint | Auth | Rôle | Description |
|---------|----------|------|------|-------------|
| GET | `/` | ❌ Non | - | Page d'accueil API |
| GET | `/api/public/health` | ❌ Non | - | Health check |
| GET | `/api/public/info` | ❌ Non | - | Informations API |
| GET | `/api/user/profile` | ✅ Oui | - | Profil utilisateur |
| GET | `/api/user/dashboard` | ✅ Oui | - | Dashboard |
| GET | `/api/user/settings` | ✅ Oui | - | Paramètres |
| GET | `/api/manager/reports` | ✅ Oui | manager | Liste rapports |
| GET | `/api/manager/reports/:id` | ✅ Oui | manager | Détails rapport |
| POST | `/api/manager/reports` | ✅ Oui | manager | Créer rapport |
| PUT | `/api/manager/reports/:id` | ✅ Oui | manager | Modifier rapport |
| DELETE | `/api/manager/reports/:id` | ✅ Oui | manager | Supprimer rapport |
| GET | `/api/manager/team` | ✅ Oui | manager | Liste équipe |
| GET | `/api/admin/users` | ✅ Oui | admin | Liste utilisateurs |
| GET | `/api/admin/users/:id` | ✅ Oui | admin | Détails utilisateur |
| POST | `/api/admin/users` | ✅ Oui | admin | Créer utilisateur |
| PUT | `/api/admin/users/:id` | ✅ Oui | admin | Modifier utilisateur |
| DELETE | `/api/admin/users/:id` | ✅ Oui | admin | Supprimer utilisateur |
| GET | `/api/admin/stats` | ✅ Oui | admin | Statistiques |
| POST | `/api/admin/users/:id/roles` | ✅ Oui | admin | Ajouter rôle |
| DELETE | `/api/admin/users/:id/roles/:role` | ✅ Oui | admin | Retirer rôle |

---

## 🧩 Architecture du Code

### Flux d'authentification

```
Client Request
    ↓
Express App (index.js)
    ↓
Route Handler (routes/*.js)
    ↓
verifyToken Middleware (middleware/auth.js)
    ↓
    ├─→ Extract JWT Token
    ├─→ Verify with Keycloak Public Key
    ├─→ Decode Token
    ↓
hasRole Middleware (middleware/auth.js)
    ↓
    ├─→ Check Realm Roles
    ├─→ Check Client Roles
    ↓
Business Logic
    ↓
Response
```

### Structure des Middlewares

#### `verifyToken` :
- Extrait le token du header `Authorization: Bearer <token>`
- Vérifie la signature JWT avec les clés publiques Keycloak
- Décode le token et attache `req.user`

#### `hasRole(role)` :
- Vérifie si l'utilisateur a le rôle requis
- Cherche dans `realm_access.roles` et `resource_access[client].roles`
- Retourne 403 si le rôle n'est pas présent

#### `hasAnyRole([roles])` :
- Vérifie si l'utilisateur a au moins un des rôles spécifiés

---

## 🔍 Résolution des Problèmes

### Problème 1 : "Token manquant ou invalide"

**Cause** : Le token n'est pas fourni ou mal formaté.

**Solution** :
```bash
# Vérifiez le format du header
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI...

# Pas de virgule, pas d'espace supplémentaire
```

### Problème 2 : "Token expiré ou invalide"

**Cause** : Le token JWT a expiré (durée de vie : 5 minutes par défaut).

**Solution** : Générez un nouveau token avec la commande curl.

### Problème 3 : "Rôle requis: manager"

**Cause** : L'utilisateur n'a pas le rôle nécessaire.

**Solution** :
1. Allez dans Keycloak Admin
2. Users > Sélectionnez l'utilisateur
3. Role mapping > Assign role
4. Sélectionnez le rôle manquant

### Problème 4 : "ECONNREFUSED localhost:8080"

**Cause** : Keycloak n'est pas démarré.

**Solution** :
```bash
# Vérifier si Keycloak tourne
docker ps

# Redémarrer Keycloak
docker start keycloak
```

### Problème 5 : "Client secret invalide"

**Cause** : Le secret dans `.env` ne correspond pas.

**Solution** :
1. Keycloak Admin > Clients > myapp-client > Credentials
2. Copiez le secret
3. Mettez à jour `.env`
4. Redémarrez l'application : `npm start`

### Problème 6 : Port 3000 déjà utilisé

**Solution** :
```bash
# Changer le port dans .env
PORT=3001

# Ou tuer le processus
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 📚 Ressources Additionnelles

### Documentation officielle :
- **Keycloak** : https://www.keycloak.org/documentation
- **JWT** : https://jwt.io/
- **Express.js** : https://expressjs.com/

### Outils utiles :
- **JWT Debugger** : https://jwt.io/#debugger
- **Postman** : https://www.postman.com/
- **Thunder Client** (VS Code Extension)

---

## 🎓 Concepts Clés

### JWT (JSON Web Token)
Un token JWT contient 3 parties :
```
eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature
   [Header]          [Payload]                  [Signature]
```

### Rôles Realm vs Client
- **Realm roles** : Rôles globaux au realm (ex: admin, user)
- **Client roles** : Rôles spécifiques à un client (ex: myapp-admin)

### OAuth 2.0 Flows
- **Password Grant** : Utilisé ici pour les tests (username/password)
- **Authorization Code** : Recommandé pour production (redirect flow)

---

## 🚀 Prochaines Étapes

1. **Frontend** : Créer une interface React/Vue.js
2. **Refresh Tokens** : Implémenter le renouvellement automatique
3. **Permissions fines** : Ajouter des permissions au-delà des rôles
4. **Production** : Configurer HTTPS, variables d'environnement sécurisées
5. **Tests** : Ajouter des tests unitaires et d'intégration

---

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

## 👤 Auteur

**Mhamed Garbaa**
- GitHub : [@mhamedgarbaa](https://github.com/mhamedgarbaa)

---

## ✨ Remerciements

Merci d'utiliser ce guide ! Si vous avez des questions ou suggestions, n'hésitez pas à ouvrir une issue sur GitHub.

**Bon développement ! 🎉**
