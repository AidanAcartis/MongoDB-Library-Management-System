# 📚 Library Management System

Un petit projet de gestion de bibliothèque utilisant **React (frontend)**, **Node.js + Express (backend)** et **MongoDB avec replica set** pour stocker les livres.

---

## 🚀 Fonctionnalités principales

* Ajouter, afficher, modifier et supprimer des livres.
* Upload et affichage des couvertures (`coverImage`).
* Filtrage et recherche des livres (par catégorie, disponibilité, titre, auteur).
* Pagination de la liste des livres.
* Sauvegarde en **MongoDB avec réplication** (lecture sur les secondaires, écriture sur le primaire).

---

## 🏗️ Architecture

```
📂 project-root
 ├── 📂 backend
 │   ├── server.js         # Point d'entrée backend
 │   ├── app.js            # Configuration Express (middlewares, routes, CORS, static files)
 │   ├── 📂 config
 │   │    └── db.js        # Connexion MongoDB (réplicat)
 │   ├── 📂 models
 │   │    └── Book.js      # Schéma Mongoose du livre
 │   ├── 📂 controllers
 │   │    └── bookController.js # Logique CRUD des livres
 │   ├── 📂 routes
 │   │    └── bookRoutes.js     # Définition des endpoints REST + Multer (upload images)
 │   └── 📂 public/uploads      # Dossier des images uploadées
 │
 ├── 📂 frontend
 │   ├── 📂 src
 │   │    ├── components
 │   │    │    └── SearchBar.jsx
 │   │    ├── pages
 │   │    │    ├── BookList.jsx      # Liste des livres avec filtres/pagination
 │   │    │    ├── BookUpdate.jsx    # Formulaire de modification
 │   │    │    ├── BookAdd.jsx       # Formulaire d’ajout
 │   │    │    └── BookDetails.jsx   # Détails d’un livre
 │   │    ├── utils
 │   │    │    ├── api.js        # Fonctions API (fetch, create, update, delete)
 │   │    │    └── getImgUrl.js  # Génère l’URL complète d’une image
 │   │    └── App.jsx            # Routes frontend
 │   └── public
 │        └── index.html
 │
 ├── 📂 mongo
 │   ├── data/db1               # Données ReplicaSet - Primary
 │   ├── data/db2               # Données ReplicaSet - Secondary 1
 │   └── data/db3               # Données ReplicaSet - Secondary 2
 │
 ├── README.md
 └── package.json
```

---

## ⚙️ Installation et lancement

### 1. Cloner le projet

```bash
git clone <repo-url>
cd project-root
```

### 2. Lancer le **backend**

```bash
cd backend
npm install
npm start
```

👉 Le backend tourne sur **[http://localhost:5000](http://localhost:5000)**

* API REST : `http://localhost:5000/api/books`
* Images : `http://localhost:5000/uploads/<nom_fichier>`

### 3. Lancer le **frontend**

```bash
cd frontend
npm install
npm start
```

👉 Le frontend tourne sur **[http://localhost:3000](http://localhost:3000)**

### 4. Lancer MongoDB avec réplicats

Configuration (exemple `mongod.conf`) :

```yaml
replication:
  replSetName: "rs0"
storage:
  dbPath: /path/to/mongo/data/db1
net:
  bindIp: 127.0.0.1
  port: 27017
```

Démarrage des instances :

```bash
mongod --port 27017 --dbpath ./mongo/data/db1 --replSet rs0
mongod --port 27018 --dbpath ./mongo/data/db2 --replSet rs0
mongod --port 27019 --dbpath ./mongo/data/db3 --replSet rs0
```

Initialiser le Replica Set :

```bash
mongosh --port 27017
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" },
    { _id: 1, host: "localhost:27018" },
    { _id: 2, host: "localhost:27019" }
  ]
})
```

Vérifier l’état :

```bash
rs.status()
```

---

## 🔗 Endpoints API

| Méthode | Endpoint         | Description                    |
| ------- | ---------------- | ------------------------------ |
| GET     | `/api/books`     | Liste des livres               |
| GET     | `/api/books/:id` | Récupérer un livre             |
| POST    | `/api/books`     | Créer un livre (avec image)    |
| PUT     | `/api/books/:id` | Modifier un livre (avec image) |
| DELETE  | `/api/books/:id` | Supprimer un livre             |

---

## 📊 Flux global

1. L’utilisateur utilise le **frontend React** pour gérer ses livres.
2. Les requêtes vont vers le **backend Express** (API REST).
3. Les images sont stockées dans `backend/public/uploads`.
4. Les données des livres sont stockées dans **MongoDB (réplication activée)** :

   * Écriture sur le **primary**.
   * Lecture optimisée depuis les **secondaries**.

---
