# King Klown et le kOA Digital Ecosystem

[Français](#français) · [English](#english)

## Français

King Klown présente le **kOA Digital Ecosystem**, un ensemble d’outils pour vérifier l’information, prendre des décisions en groupe, suivre le travail qui en découle et garder une trace des résultats. Le site propose un catalogue consultable des **24 capacités cibles** décrites dans le [dépôt de coordination kOA](https://github.com/Rejean-McCormick/kOA-Digital-Ecosystem/blob/main/docs/target/functional-chains/README.md).

### L’Éthérisme cosmique

[Éthérisme cosmique](etherisme.html) présente la religion personnelle de Réjean McCormick, son fondateur et seul membre autorisé. Cette lecture fait partie de l’univers de King Klown.

### Cinq scènes à essayer

1. **Suivre une décision**. Vérifier si la salle de la bibliothèque est réservée en suivant le dossier de Konnaxion à Orgo.
2. **Vérifier une information**. Revenir au rapport de fréquentation d’un festival avant de corriger un article.
3. **Comparer les avis**. Lire les appuis à deux projets de pont ou trouver des ressources avec SmartVote.
4. **Gérer un retard**. Décider si une livraison peut partir quand une table reste à inspecter.
5. **Préparer une leçon**. Retrouver les consignes d’une activité dans les outils de l’élève et de l’enseignante, puis sur une carte à imprimer.

### Visiter hors ligne

Ouvrez [index.html](index.html) pour le français ou [en.html](en.html) pour l’anglais directement dans un navigateur. Les scènes, le catalogue et les trois démos incluses fonctionnent hors ligne avec JavaScript activé. Les liens vers la documentation et les validations publiques nécessitent Internet.

Les scènes et leurs données sont fictives. Les fiches du catalogue précisent la portée des capacités présentées. [L’explorateur de l’architecture relationnelle](demos/explorateur.html#link/11) ouvre la relation entre le mandat et l’exploration. [Workflow Studio](demos/workflow-studio.html) permet de jouer un rôle et de gérer un imprévu. Ses exercices détaillés sont en anglais. [Wormhole](demos/wormhole.html) montre comment changer de contexte puis retrouver sa note.

### Illustration

Le [portrait d’accueil](assets/king-klown-atelier.webp) montre King Klown et ses collaborateurs autour d’une carte. Cette illustration générée s’appuie sur *The Teal-Nosed Signal* pour le visage du personnage et sur le style visuel UCKK pour la direction artistique.

## English

King Klown introduces the **kOA Digital Ecosystem**, a collection of tools that help teams check information, make decisions together, track the work that follows, and keep a record of the outcome. The site includes a searchable catalogue of the **24 target capabilities** described in the [kOA coordination repository](https://github.com/Rejean-McCormick/kOA-Digital-Ecosystem/blob/main/docs/target/functional-chains/README.md).

### Cosmic Etherism

[Cosmic Etherism](etherism.html) introduces the personal religion of Réjean McCormick, its founder and only permitted member. This reading is part of King Klown’s universe.

### Five scenarios to try

1. **Follow a decision**. Track a library room booking from the decision in Konnaxion to the task in Orgo.
2. **Check a claim**. Look up a festival attendance report before correcting a newspaper article.
3. **Compare views**. See how people support two bridge proposals or discover resources with SmartVote.
4. **Handle a delay**. Decide whether a truck can leave when one table still needs inspection.
5. **Prepare a lesson**. View the same activity instructions from the student and teacher tools and on a printable card.

### Visit offline

Open [en.html](en.html) for English or [index.html](index.html) for French directly in your browser. The scenarios, catalogue, and three bundled demos work offline with JavaScript enabled. Links to public documentation and validation results require an internet connection.

The scenarios and their data are fictional. Each catalogue entry describes the scope of the capability it presents. [The relational architecture explorer](demos/explorateur.html#link/11) opens the link between mandate and exploration in French. [Workflow Studio](demos/workflow-studio.html) lets you take on a role and respond to an unexpected change. Its detailed exercises are in English. [Wormhole](demos/wormhole.html) shows how to switch contexts and find your note again.

### Illustration

The [homepage portrait](assets/king-klown-atelier.webp) shows King Klown and his collaborators working from a map. The generated illustration draws on *The Teal-Nosed Signal* for the character’s face and the UCKK visual style for its art direction.

## Netlify

L’adresse prévue est [kk.uckk.org](https://kk.uckk.org). Importez ce dépôt GitHub dans Netlify et choisissez la branche `main`. Le fichier [netlify.toml](netlify.toml) prépare le site dans `dist/` et publie ce dossier. [Configuration Netlify](https://docs.netlify.com/build/configure-builds/overview/)

The planned address is [kk.uckk.org](https://kk.uckk.org). Import this GitHub repository into Netlify and choose the `main` branch. [netlify.toml](netlify.toml) assembles the public site in `dist/` and publishes that directory. [Netlify build settings](https://docs.netlify.com/build/configure-builds/overview/)

### Préparation locale avec Node.js / Local build with Node.js

```sh
npm ci
npm run build
```

## Structure

| Fichiers / Files | Rôle / Purpose |
| --- | --- |
| `index.html`, `en.html` | Pages d’accueil / Landing pages |
| `catalogue.js`, `catalogue-en.js` | Catalogues français et anglais / French and English catalogues |
| `site-copy-fr.js`, `site-copy-en.js` | Textes des interactions / Interactive copy |
| `app.js`, `style.css` | Interactions et styles partagés / Shared interactions and styling |
| `assets/`, `demos/` | Illustrations et démos autonomes / Illustrations and standalone demos |
| `netlify.toml`, `scripts/build-site.mjs` | Préparation et publication du site / Site build and deployment |
