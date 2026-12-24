# Guide de personnalisation du contenu du musée

Toute la **forme** (architecture 3D, éclairage, navigation hybride, mini-plan et fiches détaillées) est séparée du **fond**. Quand tu auras le contenu de ton cours, tu n'auras qu'un seul fichier principal à éditer :

👉 **`src/data/courseData.js`**

---

## 1. Modifier les informations générales du cours

Dans `COURSE_META` (haut de `src/data/courseData.js`) :
- `title` : nom affiché sur l'écran d'accueil, la barre supérieure et les panneaux monumentaux de l'Atrium.
- `subtitle` : sous-titre éditorial.
- `courseCode` : code ou semestre du cours.
- `institution` : établissement ou intitulé de formation.
- `welcomeLead` : paragraphe d'introduction sur l'écran d'accueil.

---

## 2. Personnaliser les 6 salles (`ROOMS_DATA`)

Chaque salle correspond à une aile du musée autour de l'Atrium :
- `title` / `shortTitle` / `subtitle` : nom de la salle sur le portail 3D, le dock et le plan.
- `accentColor` : couleur d'accent de la salle (bandes signalétiques, sculptures, fiches).
- `wallTint` : teinte très douce du mur du fond de la salle.
- `centerpiece` : la **pièce maîtresse** posée sur le piédestal central (`title`, `summary`, `sections`, `keyTakeaways`, `quote`, `tags`, `resources`).
  - `sculptureType` accepte : `'astrolabe'`, `'crystal'`, `'modular'`, `'torus'`, `'balance'`, `'monolith'`.
- `exhibits` : les **3 tableaux muraux** (`slot: 'left'`, `'back'`, `'right'`).

---

## 3. Ajouter tes propres images, schémas ou captures

1. Dépose tes fichiers image (`.png`, `.jpg`, `.webp`) dans le dossier **`public/images/`** (à créer à la racine du projet).
2. Dans `src/data/courseData.js`, remplace `imageUrl: null` par :
   ```js
   imageUrl: './images/mon-schema.png',
   ```
3. L'image apparaîtra **à la fois** encadrée dans la salle 3D **et** en tête de la fiche détaillée !

Si `imageUrl` reste `null`, le musée génère automatiquement une affiche graphique contemporaine basée sur `artworkPattern` (`'editorial'`, `'steps'`, `'circles'`, `'bauhaus'`, `'diagram'`, `'constellation'`, `'grid'`, `'bars'`, `'layers'`, `'arch'`, `'split'`, `'waves'`).

---

## 4. Lancer ou exporter le portfolio

```bash
# Lancer en local pendant l'édition
npm run dev

# Générer la version finale prête à héberger (GitHub Pages, Netlify, Vercel…)
npm run build
```
