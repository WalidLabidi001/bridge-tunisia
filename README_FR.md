
# Bridge Tunisia - Site Web Corporate

Ce dossier contient le code source complet pour le site web de **Bridge Tunisia**.
Le projet est construit avec **Next.js 14**, **React**, et **Tailwind CSS**.

## Structure du Projet

- `app/` : Contient toutes les pages (Home, Services, About, Contact, etc.).
- `components/` : Contient les composants réutilisables (Navbar, Footer, Cartes...).
- `public/` : Contient les images et fichiers statiques.

## 🚀 Comment Exécuter le Site (How to Run)

Prérequis : Avoir **Node.js** installé sur votre machine.

### 1. Installation des dépendances

Ouvrez un terminal dans ce dossier (`bridge-tunisia`) et lancez la commande suivante pour installer les librairies nécessaires :

```bash
npm install
```

### 2. Le mode développement

Pour lancer le site en local et voir les modifications en temps réel :

```bash
npm run dev
```

Ouvrez ensuite votre navigateur sur **http://localhost:3000**.

### 3. Construction pour la production

Pour créer une version optimisée du site (pour le déploiement) :

```bash
npm run build
npm start
```

## Fonctionnalités Incluses (MVP)

- **Page d'accueil** complète avec Hero, Valeurs, Services, Preuves sociales.
- **Pages Services** détaillées :
  - *Staff Augmentation*
  - *Outsourcing / Delivery*
  - *Consulting Digital*
  - *Formation / Academy*
- **À Propos** : Mission, Vision, Équipe, Partenaires.
- **Carrières** : Liste des offres et culture.
- **Blog** : Liste des articles.
- **Contact** : Formulaire fonctionnel (visuel), coordonnées, et placeholder Calendly.
- **Responsive Design** : Compatible Mobile, Tablette et Desktop.

## Personnalisation

- **Couleurs** : Modifiez `tailwind.config.ts` ou utilisez les classes `bg-blue-600`, `text-blue-900` etc.
- **Contenu** : Modifiez directement les textes dans les fichiers `.tsx` situés dans `app/`.

---

Développé par votre Assistant AI.
