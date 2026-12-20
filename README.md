# pedahp — Assistant de préparation pédagogique

Application web autonome (un seul fichier HTML) pour préparer les cours de la semaine, relire les cinq documents produits, les classer dans un classeur et les exporter. Les cinq documents sont générés en PDF ; les tableaux Markdown sont convertis en vrais tableaux PDF et les figures géométriques ASCII sont préservées en police monospace.

## Contenu du dépôt

| Fichier | Rôle |
| --- | --- |
| `index.html` | L'application complète : interface, connexion IA, classeur, génération des cinq PDF (avec tableaux). |
| `data.json` | Les données de l'application, lues et écrites par le bouton « Synchroniser GitHub ». |
| `manifest.webmanifest` | Manifeste PWA : nom, icônes, affichage plein écran. |
| `sw.js` | Service worker : installation sur mobile et ouverture hors connexion. |
| `icons/` | Icônes 180, 192, 512 et 512 maskable. |

## Synchronisation GitHub de data.json

Dans **Paramètres → Synchronisation GitHub** (ou le bouton **Synchroniser GitHub** dans l'en-tête) :

1. **Dépôt** : `Emma1208/pedahp` (modifiable).
2. **Branche** : `main`.
3. **Jeton GitHub (PAT)** : un jeton *fine-grained* limité à ce dépôt, avec le droit **Contents : Read and write**.

Le bouton **Envoyer vers GitHub** écrit `data.json` dans le dépôt. **Télécharger depuis GitHub** relit le fichier et remplace les données de l'appareil. **Synchroniser** compare la date du fichier distant avec le dernier échange : il télécharge si le dépôt est plus récent, sinon il envoie.

### Format de data.json

```json
{
  "app": "pedahp",
  "schema": 1,
  "encoding": "gzip+base64",
  "updatedAt": "2026-12-11T18:40:00.000Z",
  "counts": { "lots": 12, "sources": 4, "options": 6, "classes": 3 },
  "payload": "H4sIAAAA…"
}
```

`payload` contient l'export complet (école, classes, options, fournisseur IA, lots, sources, préférences) sérialisé en JSON, compressé en gzip puis encodé en base64. Si le navigateur ne gère pas la compression, `encoding` vaut `base64` et `payload` est le JSON encodé directement. Un `data.json` au format lisible exporté par l'application reste accepté en lecture.

### Sécurité

- Le jeton n'est jamais écrit dans le dépôt ni dans `data.json` : il reste dans le stockage local du navigateur.
- Un dépôt public rend `data.json` lisible par toute personne qui connaît l'adresse : utilisez un dépôt privé pour des données d'élèves.
- Les clés des fournisseurs IA restent dans le coffre chiffré de l'appareil et ne sont pas incluses dans l'export.

## Installation sur mobile (PWA)

1. Ouvrir `https://emma1208.github.io/pedahp/` dans Chrome (Android) ou Safari (iPhone/iPad).
2. Chrome : menu ⋮ → **Installer l'application** (ou **Ajouter à l'écran d'accueil**).
3. Safari : bouton Partager → **Sur l'écran d'accueil**.
4. L'application s'ouvre ensuite en plein écran, avec l'icône pedahp, et reste utilisable hors connexion (les données locales et le classeur fonctionnent sans réseau).

Le service worker met en cache la page et les icônes ; `data.json` est toujours demandé au réseau en priorité pour éviter de servir une version périmée.

## Limites connues

- Les cinq documents PDF du classeur restent dans le stockage du navigateur : exportez les ZIP depuis le classeur pour les conserver ou les transférer.
- Les tableaux générés par l'IA sont rendus en vrais tableaux s'ils suivent le format Markdown (`| a | b |` avec une ligne `|---|---|`). Pour les leçons de géométrie, les figures ASCII légendées produites dans un bloc `figure` sont préservées en police monospace dans le PDF ; les schémas ne sont demandés que lorsqu'ils aident réellement la compréhension.
- GitHub limite la taille des fichiers : `data.json` reste largement en dessous tant que les sources texte restent raisonnables.
