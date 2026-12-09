# ⚙️ DSU Back — API de l'ERP

API REST de **DSU**, un projet d'ERP multi-plateforme réalisé en équipe pendant ma formation **Concepteur Développeur d'Applications (CDA)** chez Simplon. Elle est construite avec **Node.js, Express et TypeScript**.

DSU est composé de trois briques :

| Repo | Rôle |
| --- | --- |
| [DSU-Desktop](https://github.com/SakouDev/DSU-Desktop) | Application de gestion pour poste de travail |
| [DSU-Mobile](https://github.com/SakouDev/DSU-Mobile) | Application mobile complémentaire |
| **DSU-Back** (ce repo) | API commune aux deux applications |

## Mon rôle

J'ai principalement développé les interfaces desktop et mobile, et j'ai participé à la résolution des problèmes de cette API et à son intégration avec les deux clients.

## Stack

| Partie | Technologies |
| --- | --- |
| Serveur | Node.js, Express, TypeScript |
| Bases de données | PostgreSQL (Sequelize), MongoDB (Mongoose) |
| Authentification | JWT, bcrypt |
| Sécurité | Helmet, CORS |
| Documentation | Swagger (swagger-jsdoc, swagger-ui-express) |
| Logs | Winston (rotation quotidienne), Morgan |
| Tâches planifiées / mails | node-cron, Nodemailer |
| Tests | Jest, Supertest (unitaires et d'intégration) |
| Production | PM2 |

## Lancer le projet en local

Prérequis : Node.js et npm, une base PostgreSQL et une base MongoDB.

```bash
git clone https://github.com/SakouDev/DSU-Back.git
cd DSU-Back
npm install
```

Crée un fichier `.env` à la racine avec tes accès aux bases de données et ta clé JWT, puis :

```bash
npm run dev
```

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur en développement (nodemon) |
| `npm run build` | Compile le TypeScript dans `build/` |
| `npm start` | Lance la version compilée |
| `npm test` | Lance les tests unitaires |
| `npm run test-inte` | Lance les tests d'intégration |

## Ce que ce projet m'a appris

- La conception d'une API REST consommée par plusieurs clients
- L'utilisation conjointe d'une base relationnelle et d'une base NoSQL
- La sécurisation d'une API (JWT, hash des mots de passe, Helmet)
- L'écriture de tests unitaires et d'intégration
- Le travail en équipe
