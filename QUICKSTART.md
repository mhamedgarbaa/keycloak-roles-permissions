# 🚀 Guide de Démarrage Rapide - Keycloak

Guide rapide en 5 minutes pour démarrer avec le projet.

---

## ⚡ Installation Express (5 minutes)

### 1️⃣ Démarrer Keycloak (2 min)

```bash
docker run -d --name keycloak -p 8080:8080 -e KEYCLOAK_ADMIN=admin -e KEYCLOAK_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak:latest start-dev
```

Attendez 30 secondes, puis ouvrez : http://localhost:8080

### 2️⃣ Configurer Keycloak (2 min)

1. **Connexion** : http://localhost:8080/admin (admin/admin)
2. **Créer Realm** : Master > Create Realm > Nom: `MyApp`
3. **Créer Client** :
   - Clients > Create client
   - Client ID: `myapp-client`
   - Client authentication: ON
   - Save
4. **Copier le Secret** : Onglet Credentials > Copier le Client Secret
5. **Créer Rôles** : Realm roles > Créer `user`, `manager`, `admin`
6. **Créer Utilisateur** :
   - Users > Add user
   - Username: `test.user`
   - Email verified: ON
   - Create
   - Onglet Credentials > Set password: `password123` (Temporary: OFF)
   - Onglet Role mapping > Assign role > `user`

### 3️⃣ Configurer l'App (1 min)

```bash
cd app
npm install
copy .env.example .env
```

Éditez `.env` et collez votre Client Secret :
```env
KEYCLOAK_CLIENT_SECRET=VOTRE_SECRET_ICI
```

```bash
npm start
```

### 4️⃣ Tester (30 sec)

**Test public** :
```bash
curl http://localhost:3000/api/public/health
```

**Obtenir un token** :
```bash
curl -X POST "http://localhost:8080/realms/MyApp/protocol/openid-connect/token" -d "client_id=myapp-client" -d "client_secret=VOTRE_SECRET" -d "username=test.user" -d "password=password123" -d "grant_type=password"
```

**Tester avec le token** :
```bash
curl -H "Authorization: Bearer VOTRE_TOKEN" http://localhost:3000/api/user/profile
```

---

## ✅ C'est tout !

Votre API est maintenant fonctionnelle ! 

📖 Pour la documentation complète, voir : **[DOCUMENTATION.md](DOCUMENTATION.md)**

---

## 🆘 Problèmes ?

| Problème | Solution |
|----------|----------|
| Port 8080 occupé | `docker stop keycloak` puis redémarrer |
| Port 3000 occupé | Changer `PORT=3001` dans `.env` |
| Token expiré | Générer un nouveau token (durée 5 min) |
| 401 Unauthorized | Vérifier le token et le client secret |
| 403 Forbidden | Vérifier que l'utilisateur a le bon rôle |

---

**Bon développement ! 🎉**
