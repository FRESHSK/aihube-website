# Prérequis — AIHUBE website

## Pour développer en local

- **Node.js** >= 20.x (LTS recommandé)
- **npm** (fourni avec Node.js)
- Un éditeur de code (VS Code recommandé)

Installation des dépendances :

```bash
npm install
```

Dépendances principales (voir `package.json` pour les versions exactes) :
- `astro`
- Tailwind CSS (intégré via le plugin Astro)

Aucune base de données, aucune variable d'environnement requise pour le développement local — le site est entièrement statique.

## Pour build / tester le build de production

```bash
npm run build
npm run preview
```

## Pour déployer

- Accès **Git** en écriture sur `github.com/FRESHSK/aihube-website` (branche `main`).
- Accès **SSH** au VPS Hostinger (`2.25.2.132`) avec droits `sudo` (pour déclencher le redeploy Coolify via `docker exec`).
- Coolify doit avoir l'application configurée (uuid `07f1bivwa4j4wr3fozopakyt`) avec la source Git connectée.

## Infra de production (déjà en place, rien à configurer normalement)

- VPS Hostinger avec Docker + Coolify installés.
- Caddy en reverse proxy sur les ports 80/443, avec une route vers le conteneur de l'application.
- DNS du domaine `aihube.com` pointant vers le VPS.

## Outils optionnels utiles

- `npx astro check` — vérifie les erreurs TypeScript/Astro avant de committer.
- Claude in Chrome (ou tout navigateur) pour visualiser rapidement les pages en local ou en prod.
