# AIHUBE — Site web marketing

Site vitrine d'AIHUBE LLC. Build statique **Astro + Tailwind**, déployé via **Coolify** (Docker) sur le VPS Hostinger, derrière **Caddy**, sur `aihube.com`.

## Stack

- [Astro](https://astro.build/) (générateur de site statique)
- Tailwind CSS
- Node.js 20+

## Structure du projet

```
src/
  components/    Composants réutilisables (Header, Footer, boutons, icônes...)
  layouts/       Layout de base de toutes les pages
  pages/         Une page par fichier (routing basé sur le système de fichiers Astro)
  styles/        CSS global
public/
  images/        Images statiques servies telles quelles
  favicon.png
scripts/
  make-favicon.mjs
Dockerfile        Image de production (build + serve via nginx)
nginx.conf         Config nginx utilisée dans le conteneur de prod
astro.config.mjs
```

## Développement local

```bash
npm install
npm run dev
```

Le site est alors servi en local (par défaut sur `http://localhost:4321`).

Avant de proposer un changement, toujours vérifier qu'il n'y a pas d'erreur de build :

```bash
npx astro check
npm run build
```

## Workflow de déploiement

Ce projet suit un workflow **"discuter avant de déployer"** :

1. Le code est modifié / développé localement (ou par Claude dans ce dossier).
2. Amine relit et teste en local (`npm run dev`), on discute des changements.
3. Une fois validé, le code est poussé sur GitHub (`git push origin main`).
4. Un redeploy est déclenché manuellement sur Coolify (le webhook auto-deploy n'est pas fiable sur cette instance) :
   ```bash
   docker exec coolify php artisan tinker --execute="
   \$app = App\Models\Application::where('uuid','07f1bivwa4j4wr3fozopakyt')->first();
   \$deployment_uuid = (string) Illuminate\Support\Str::uuid();
   queue_application_deployment(deployment_uuid: \$deployment_uuid, application: \$app, force_rebuild: false, is_api: false);
   echo \$deployment_uuid;
   "
   ```
5. Vérifier le statut du déploiement (`App\Models\ApplicationDeploymentQueue`) puis tester en prod sur `https://aihube.com`.

## Dépôt GitHub

`github.com/FRESHSK/aihube-website` (public, branche `main`).

## Infra

- VPS Hostinger (`2.25.2.132`), Coolify pour le build/deploy Docker, Caddy en reverse proxy devant (ports 80/443 gérés par Caddy, pas par le proxy Traefik interne de Coolify).
- Voir `REQUIREMENTS.md` pour les prérequis détaillés.
