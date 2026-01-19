# Plateformes Agréées ANJ - Site Comparatif

Site comparatif des plateformes de jeux en ligne agréées par l'Autorité Nationale des Jeux (ANJ) en France.

## 🚀 Démarrage rapide

### Installation

```bash
npm install
```

### Développement local

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

### Build de production

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`

## 📋 Configuration

Créez un fichier `.env` à la racine du projet:

```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_clé_anon_supabase
```

## 🌐 Déploiement

Consultez le fichier [DEPLOY.md](./DEPLOY.md) pour les instructions détaillées de déploiement sur:
- Vercel (recommandé)
- Netlify
- Cloudflare Pages

## 🏗️ Technologies utilisées

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Supabase** - Base de données et analytics
- **Lucide React** - Icônes

## 📊 Fonctionnalités

- ✅ Listing des plateformes agréées ANJ
- ✅ Système de notation éditorial
- ✅ Affichage aléatoire pour l'équité
- ✅ Pages détaillées par plateforme
- ✅ Méthodologie transparente
- ✅ FAQ et glossaire
- ✅ Tracking des redirections (gclid)
- ✅ Dashboard analytics (privé)
- ✅ Responsive design
- ✅ SEO optimisé

## 🔒 Sécurité

- Variables sensibles dans `.env` (non versionné)
- RLS (Row Level Security) sur Supabase
- Validation des données côté serveur
- Protection contre les redirections multiples

## 📄 Structure du projet

```
src/
├── components/     # Composants réutilisables
├── pages/          # Pages de l'application
├── data/           # Données des plateformes
├── types/          # Types TypeScript
├── utils/          # Utilitaires (Supabase, SEO)
└── App.tsx         # Composant principal

supabase/
└── migrations/     # Migrations de base de données

public/
├── robots.txt      # Configuration SEO
└── sitemap.xml     # Plan du site
```

## 🎯 Analytics

L'accès à la page analytics est restreint. Elle n'apparaît pas dans la navigation publique pour des raisons de confidentialité des données.

## 📝 Licence

Tous droits réservés.

## 🤝 Contact

Pour toute question concernant le projet, consultez la page "Qui sommes-nous" sur le site.
