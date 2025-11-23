# 🧪 Guide de Test Rapide

## Utilisateurs disponibles

| Username | Password | Rôles | Accès |
|----------|----------|-------|-------|
| `sinda` | `1234` | user, manager | Routes user + manager |

## 🚀 Test rapide en 3 commandes

### 1. Obtenir un token
```bash
curl -X POST "http://localhost:8080/realms/MyApp/protocol/openid-connect/token" -d "client_id=myapp-client&client_secret=DxYCHywmNXg6GBdZ76amTdgZQ6V4Ic9v&username=sinda&password=1234&grant_type=password"
```

### 2. Copier le access_token

### 3. Tester l'API
```bash
# Remplacez YOUR_TOKEN par votre token
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/user/profile
```

## 📡 Endpoints disponibles

### Routes publiques (sans auth)
```bash
curl http://localhost:3000/api/public/health
curl http://localhost:3000/api/public/info
```

### Routes utilisateur (avec auth)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/user/profile
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/user/dashboard
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/user/settings
```

### Routes manager (rôle: manager)
```bash
# Liste des rapports
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/manager/reports

# Créer un rapport
curl -X POST http://localhost:3000/api/manager/reports \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Mon rapport\",\"type\":\"monthly\"}"

# Détails d'un rapport
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/manager/reports/1

# Équipe
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/manager/team
```

## 🤖 Script automatisé

Lancez simplement :
```bash
test-api.bat
```

## 📋 Checklist de vérification

- [x] Keycloak fonctionne (http://localhost:8080)
- [x] API Node.js fonctionne (http://localhost:3000)
- [x] Utilisateur "sinda" créé et configuré
- [x] Client secret configuré dans .env
- [x] Direct Access Grants activé dans Keycloak

## 🔧 Dépannage

### Token expiré
Les tokens expirent après 5 minutes. Générez un nouveau token.

### Erreur 401
Vérifiez que le token est bien dans le format :
```
Authorization: Bearer eyJhbGc...
```

### Erreur 403
L'utilisateur n'a pas le rôle requis. Vérifiez dans Keycloak Admin.

## 📚 Documentation complète

Voir `DOCUMENTATION.md` pour le guide complet.
