# 💻 Application Keycloak Roles Demo

Application Node.js/Express démontrant l'authentification et l'autorisation avec Keycloak.

## 🚀 Installation

```bash
npm install
cp .env.example .env
# Éditer .env avec le client secret
npm start
```

## 📡 Endpoints

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/api/public/health` | Non | - | Health check |
| GET | `/api/public/info` | Non | - | Info publique |
| GET | `/api/user/profile` | Oui | - | Profil utilisateur |
| GET | `/api/user/dashboard` | Oui | user | Dashboard |
| GET | `/api/manager/reports` | Oui | manager | Liste rapports |
| POST | `/api/manager/reports` | Oui | manager | Créer rapport |
| GET | `/api/admin/users` | Oui | admin | Liste utilisateurs |
| POST | `/api/admin/users` | Oui | admin | Créer utilisateur |

## 🧪 Tests

```bash
# Obtenir un token
TOKEN=$(curl -X POST 'http://localhost:8080/realms/MyApp/protocol/openid-connect/token' \
  -d 'client_id=myapp-client' \
  -d 'client_secret=YOUR_SECRET' \
  -d 'username=john.doe' \
  -d 'password=password123' \
  -d 'grant_type=password' \
  | jq -r '.access_token')

# Tester
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/user/profile
```
