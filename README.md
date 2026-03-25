# 📝 Blog API

Une API REST pour gérer un blog simple, construite avec Node.js, Express et SQLite.

---

## 🚀 Installation

### 1. Cloner le projet
```bash
git clone <lien-du-depot>
cd blog-api
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Démarrer le serveur
```bash
node index.js
```

Le serveur démarre sur : **http://localhost:3000**

---

## 📚 Documentation Swagger

Accéder à la documentation interactive :
```
http://localhost:3000/api-docs
```

---

## 🔗 Endpoints disponibles

### 📌 Articles

| Méthode | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/articles | Récupérer tous les articles |
| GET | /api/articles/{id} | Récupérer un article par ID |
| GET | /api/articles/search?query=texte | Rechercher des articles |
| POST | /api/articles | Créer un article |
| PUT | /api/articles/{id} | Modifier un article |
| DELETE | /api/articles/{id} | Supprimer un article |

---

## 🔍 Filtres disponibles

Filtrer par catégorie :
```
GET /api/articles?categorie=Tech
```

Filtrer par auteur :
```
GET /api/articles?auteur=Gerry
```

Filtrer par date :
```
GET /api/articles?date=2026-03-25
```

Combiner les filtres :
```
GET /api/articles?categorie=Tech&date=2026-03-25
```

---

## 📦 Exemples d'utilisation

### Créer un article
```json
POST /api/articles
{
  "titre": "Mon article",
  "contenu": "Contenu de l'article",
  "auteur": "Gerry",
  "categorie": "Tech",
  "tags": ["nodejs", "api"]
}
```

### Modifier un article
```json
PUT /api/articles/1
{
  "titre": "Titre modifié",
  "contenu": "Nouveau contenu",
  "categorie": "Science",
  "tags": ["science", "blog"]
}
```

---

## ⚙️ Technologies utilisées

- **Node.js** — Serveur
- **Express** — Framework web
- **SQLite** — Base de données
- **Swagger** — Documentation API

---

## 📁 Structure du projet
```
blog-api/
├── index.js
├── package.json
├── README.md
├── config/
│   └── swagger.js
├── controllers/
│   └── articlesController.js
├── models/
│   └── database.js
└── routes/
    └── articles.js
```

---

## 📌 Codes HTTP utilisés

| Code | Signification |
|------|--------------|
| 200 | Succès |
| 201 | Création réussie |
| 400 | Requête invalide |
| 404 | Ressource non trouvée |
| 500 | Erreur serveur |