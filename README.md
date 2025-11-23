# 🔐 Keycloak Roles & Permissions - Node.js

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Keycloak](https://img.shields.io/badge/Keycloak-23.0+-blue.svg)](https://www.keycloak.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Projet complet démontrant l'**authentification** et l'**autorisation** avec Keycloak dans une application Node.js/Express, avec gestion des rôles et permissions.

---

## ✨ Fonctionnalités

- ✅ Authentification JWT avec Keycloak
- ✅ Gestion des rôles (user, manager, admin)
- ✅ Protection des routes par rôle
- ✅ Vérification des tokens avec clés publiques
- ✅ API RESTful complète
- ✅ Middleware de sécurité
- ✅ Documentation complète

---

## 🎯 Cas d'Usage

Ce projet est idéal pour :
- Apprendre Keycloak et l'authentification JWT
- Implémenter un système de rôles dans votre application
- Base de départ pour un projet sécurisé
- Démonstration de bonnes pratiques de sécurité

---

## 🏗️ Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Client    │─────▶│  Express    │─────▶│  Keycloak   │
│  (cURL/UI)  │      │  API + JWT  │      │   Server    │
└─────────────┘      └─────────────┘      └─────────────┘
      │                     │                     │
      │  1. Request token   │                     │
      │────────────────────────────────────────▶  │
      │                     │  2. Validate user   │
      │  ◀────────────────────────────────────────│
      │  3. JWT Token       │                     │
      │                     │                     │
      │  4. Request + Token │                     │
      │────────────────────▶│                     │
      │                     │  5. Verify token    │
      │                     │────────────────────▶│
      │                     │  6. Public key      │
      │                     │◀────────────────────│
      │  7. Response        │                     │
      │◀────────────────────│                     │
```

---

## 📦 Installation Rapide

### Prérequis
- Node.js 18+
- Docker (pour Keycloak)

### 1. Cloner le projet
```bash
git clone https://github.com/mhamedgarbaa/keycloak-roles-permissions.git
cd keycloak-roles-permissions
```

### 2. Démarrer Keycloak
```bash
docker run -d --name keycloak -p 8080:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=admin \
  quay.io/keycloak/keycloak:latest start-dev
```

### 3. Configurer Keycloak
Suivez le guide : **[DOCUMENTATION.md](DOCUMENTATION.md)** (section Configuration)

### 4. Installer et lancer l'application
```bash
cd app
npm install
cp .env.example .env
# Éditez .env avec votre client secret
npm start
```

🎉 L'API est disponible sur : **http://localhost:3000**

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[DOCUMENTATION.md](DOCUMENTATION.md)** | Documentation complète de A à Z |
| **[QUICKSTART.md](QUICKSTART.md)** | Guide de démarrage rapide (5 min) |
| **[app/README.md](app/README.md)** | Documentation de l'application Node.js |

---

## 🔑 Utilisateurs de Test

Une fois Keycloak configuré, vous aurez ces utilisateurs :

| Username | Password | Rôles | Description |
|----------|----------|-------|-------------|
| `john.doe` | `password123` | user | Utilisateur standard |
| `jane.manager` | `password123` | user, manager | Manager |
| `bob.admin` | `password123` | user, manager, admin | Administrateur |

---

## 📡 API Endpoints

### Routes Publiques
```http
GET /api/public/health          # Health check
GET /api/public/info            # Informations API
```

### Routes Utilisateur (Auth requise)
```http
GET /api/user/profile           # Profil utilisateur
GET /api/user/dashboard         # Dashboard
GET /api/user/settings          # Paramètres
```

### Routes Manager (Rôle: manager)
```http
GET    /api/manager/reports     # Liste des rapports
POST   /api/manager/reports     # Créer un rapport
GET    /api/manager/reports/:id # Détails d'un rapport
PUT    /api/manager/reports/:id # Modifier un rapport
DELETE /api/manager/reports/:id # Supprimer un rapport
GET    /api/manager/team        # Liste de l'équipe
```

### Routes Admin (Rôle: admin)
```http
GET    /api/admin/users         # Liste des utilisateurs
POST   /api/admin/users         # Créer un utilisateur
GET    /api/admin/users/:id     # Détails d'un utilisateur
PUT    /api/admin/users/:id     # Modifier un utilisateur
DELETE /api/admin/users/:id     # Supprimer un utilisateur
GET    /api/admin/stats         # Statistiques système
POST   /api/admin/users/:id/roles        # Ajouter un rôle
DELETE /api/admin/users/:id/roles/:role  # Retirer un rôle
```

---

## 🧪 Exemples d'Utilisation

### 1. Obtenir un token
```bash
curl -X POST "http://localhost:8080/realms/MyApp/protocol/openid-connect/token" \
  -d "client_id=myapp-client" \
  -d "client_secret=YOUR_SECRET" \
  -d "username=john.doe" \
  -d "password=password123" \
  -d "grant_type=password"
```

### 2. Utiliser le token
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/user/profile
```

### 3. Créer un rapport (manager)
```bash
curl -X POST http://localhost:3000/api/manager/reports \
  -H "Authorization: Bearer TOKEN_MANAGER" \
  -H "Content-Type: application/json" \
  -d '{"title":"Rapport Q1","type":"quarterly"}'
```

### 4. Liste des utilisateurs (admin)
```bash
curl -H "Authorization: Bearer TOKEN_ADMIN" \
  http://localhost:3000/api/admin/users
```

---

## 🛠️ Technologies Utilisées

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **jsonwebtoken** - Gestion des JWT
- **jwks-rsa** - Vérification des signatures JWT
- **axios** - Client HTTP
- **dotenv** - Variables d'environnement

### Authentification
- **Keycloak** - Serveur d'authentification
- **OAuth 2.0** - Protocole d'autorisation
- **OpenID Connect** - Couche d'authentification

---

## 📂 Structure du Projet

```
keycloak-roles-permissions/
├── LICENSE
├── README.md                    # Ce fichier
├── DOCUMENTATION.md             # Documentation complète
├── QUICKSTART.md               # Guide rapide
└── app/
    ├── package.json
    ├── .env.example
    ├── .gitignore
    ├── README.md
    └── src/
        ├── index.js             # Point d'entrée
        ├── config/
        │   └── keycloak.js      # Configuration Keycloak
        ├── middleware/
        │   └── auth.js          # Middleware d'authentification
        └── routes/
            ├── public.js        # Routes publiques
            ├── user.js          # Routes utilisateur
            ├── manager.js       # Routes manager
            └── admin.js         # Routes admin
```

---

## 🔒 Sécurité

Ce projet implémente les meilleures pratiques de sécurité :

- ✅ Tokens JWT signés avec RS256
- ✅ Vérification des signatures avec clés publiques
- ✅ Vérification de l'issuer
- ✅ Gestion de l'expiration des tokens
- ✅ Séparation des rôles et permissions
- ✅ Pas de secrets dans le code
- ✅ Variables d'environnement pour la configuration

---

## 🐛 Résolution des Problèmes

### Le serveur Keycloak ne démarre pas
```bash
# Vérifier les logs
docker logs keycloak

# Redémarrer
docker restart keycloak
```

### Erreur 401 Unauthorized
- Vérifiez que le token est valide (durée 5 min)
- Vérifiez le format : `Authorization: Bearer <token>`
- Vérifiez le client secret dans `.env`

### Erreur 403 Forbidden
- L'utilisateur n'a pas le rôle requis
- Vérifiez les rôles dans Keycloak Admin

### Port déjà utilisé
```bash
# Changer le port dans .env
PORT=3001

# Ou libérer le port
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 🚀 Déploiement en Production

### Checklist
- [ ] Utiliser HTTPS
- [ ] Configurer des secrets forts
- [ ] Activer les logs
- [ ] Configurer CORS correctement
- [ ] Utiliser des variables d'environnement
- [ ] Activer le rate limiting
- [ ] Configurer les redirects Keycloak
- [ ] Utiliser un reverse proxy (nginx)
- [ ] Configurer les backups

---

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 📞 Support

- **Documentation** : [DOCUMENTATION.md](DOCUMENTATION.md)
- **Issues** : [GitHub Issues](https://github.com/mhamedgarbaa/keycloak-roles-permissions/issues)
- **Email** : contact@example.com

---

## 🌟 Remerciements

- [Keycloak](https://www.keycloak.org/) pour l'excellent serveur d'authentification
- [Express.js](https://expressjs.com/) pour le framework web
- La communauté open source

---

## 📊 Statistiques du Projet

- 🎯 Endpoints : 20+
- 🔐 Rôles : 3 (user, manager, admin)
- 📦 Dépendances : 6 principales
- 📄 Lignes de code : ~800
- 📚 Documentation : Complète

---

## 🎓 Tutoriels Recommandés

1. **[QUICKSTART.md](QUICKSTART.md)** - Commencer en 5 minutes
2. **[DOCUMENTATION.md](DOCUMENTATION.md)** - Guide complet
3. **Keycloak Docs** - https://www.keycloak.org/documentation

---

## 🔄 Roadmap

- [ ] Ajouter des tests unitaires
- [ ] Interface web React/Vue.js
- [ ] Support des refresh tokens
- [ ] Gestion des permissions fines
- [ ] Logs avancés avec Winston
- [ ] Monitoring avec Prometheus
- [ ] Documentation Swagger/OpenAPI
- [ ] CI/CD avec GitHub Actions

---

## ⭐ Vous aimez ce projet ?

N'oubliez pas de donner une étoile ⭐ sur GitHub !

---

**Développé avec ❤️ par Mhamed Garbaa**

[![GitHub](https://img.shields.io/badge/GitHub-mhamedgarbaa-black?style=flat&logo=github)](https://github.com/mhamedgarbaa)
