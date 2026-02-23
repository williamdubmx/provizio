# ProviziO

Application full-stack pour indépendants : calcul et isolation automatique de la TVA, URSSAF et impôts à chaque revenu encaissé.

## Stack

- **Frontend**: React + Vite + TailwindCSS + Axios
- **Backend**: Node.js + Express + JWT
- **Database**: PostgreSQL + Prisma ORM

## Structure

```text
provizio/
├─ backend/
├─ frontend/
├─ docker-compose.yml
└─ README.md
```

## Installation locale

### 1) Base de données

```bash
docker compose up -d db
```

### 2) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run dev
```

Le backend tourne sur `http://localhost:4000`.

API principales:

- `POST /auth/register`
- `POST /auth/login`
- `GET /transactions`
- `POST /transactions`
- `GET /transactions/export.csv`
- `GET /stats`

### 3) Frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

Le frontend tourne sur `http://localhost:5173`.

## Compte de test

Seed par défaut:

- Email: `demo@provizio.app`
- Mot de passe: `demo1234`

## Notes

- Les taux de calcul sont dans `backend/src/services/calculator.js`.
- Pour changer l'URL backend côté frontend: créer `frontend/.env` avec `VITE_API_URL=http://localhost:4000`.
