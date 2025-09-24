# Ciné API — Template (Express + PostgreSQL sur Neon, SQL brut)

## 🚀 Démarrage rapide

1. **Cloner** ce repo puis installer les dépendances :

```bash
npm install
```

2. **Configurer l'environnement** : copier `.env.example` en `.env` puis renseigner `DATABASE_URL` (Neon) et `PORT` si besoin.

3. **Créer le schéma** :

```bash
psql "$DATABASE_URL" -f sql/schema.sql
psql "$DATABASE_URL" -f sql/seed.sql   # (optionnel)
```

4. **Lancer le serveur** :

```bash
npm run dev
# http://localhost:3002/health
# http://localhost:3002/api-docs
```

5. **Lancer les tests** :

```bash
npm test
```

## 📂 Arborescence

```
src/
  app.js
  server.js
  db.js
  swagger.js
  testDB.js
  middleware/errorHandler.js
  controllers/
    filmsController.js
    reviewsController.js
  routes/
    films.js
    reviews.js
sql/
  schema.sql
  seed.sql
tests/
  health.test.js
  films.test.js
  reviews.test.js
```

## 🧱 Fonctionnalités

- **CRUD complet pour films :**
    - GET /films — lister tous les films
    - GET /films/:id — récupérer un film par ID
    - POST /films — créer un nouveau film
    - PUT /films/:id — mettre à jour un film existant
    - DELETE /films/:id — supprimer un film

- **CRUD complet pour reviews :**
    - GET /films/:film_id/reviews — lister les critiques d’un film
    - POST /films/:film_id/reviews — ajouter une critique
    - DELETE /reviews/:id — supprimer une critique

- **Gestion des erreurs centralisée dans middleware/errorHandler.js**

- **Validation des champs (ex: titre requis, rating entre 0 et 5)**

- **Pagination possible sur les reviews (limit, offset)**


## 🧱 À compléter pour le projet

- Implémenter **tous les endpoints REST** pour `films` et `reviews`.
- Crée les services pour les **controllers**
- Rédiger la **documentation Swagger** pour chaque route.
- Écrire des **tests unitaires** (Jest + SuperTest) couvrant au minimum `GET /films` et `POST /films`.
- Gérer les **erreurs** et **codes HTTP** proprement.
- Soigner l’**organisation du code** (routes, contrôleurs, services si besoin).

## 💡 Conseils pédagogiques

- Commencer simple (CRUD en mémoire), puis brancher la **base de données**.
- Travailler par **petits incréments** + tests fréquents.
- Utiliser **Postman** pour explorer et documenter les appels.