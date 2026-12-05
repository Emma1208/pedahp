# pedahp

Assistant de préparation pédagogique pour une semaine de cours. À partir d'une classe, d'une option et d'une semaine du programme, pedahp prépare cinq documents, vous les relisez, puis vous les classez.

## Les cinq documents

| Document | Format | Usage |
| --- | --- | --- |
| Fiche de préparation | PDF | Déroulé de la séance, objectifs, activités, évaluation |
| Note de résumé | Word | Résumé de cours pour les apprenants |
| Journal de classe | Word | Traçabilité de la séance |
| Cahier de composition | Word | Sujet, corrigé et barème |
| Cahier des questions | Word | Vérification des acquis |

Chaque lot validé produit aussi un ZIP complet, rangé par année, classe, option et semaine.

## Utilisation

1. Ouvrez `index.html` dans un navigateur récent (Chrome, Edge, Firefox).
2. Dans **Réglages**, renseignez l'établissement, puis créez une classe et son option avec son plan et sa prévision de matière.
3. Dans **Réglages → Connexion IA**, choisissez un fournisseur, saisissez votre clé et sélectionnez un modèle. La clé reste en mémoire et n'est jamais enregistrée.
4. Dans **Préparer**, choisissez la classe, l'option et la semaine, puis lancez la préparation.
5. Relisez les cinq brouillons, marquez-les comme relus, puis validez le classement.

## Données et sauvegarde

- Les réglages, options, sources et lots sont conservés dans le navigateur : IndexedDB pour les documents, `localStorage` pour les réglages, les métadonnées du classeur et le brouillon en cours.
- `localStorage` est vérifié à chaque démarrage (écriture puis relecture de contrôle). Si le navigateur le refuse, pedahp passe en sauvegarde temporaire et prévient à l'écran.
- **Réglages → Données et sauvegarde** exporte un fichier `data.json` : établissement, options, fournisseur, lots et préférences. Le même fichier peut être réimporté sur un autre poste.
- Les clés d'API ne figurent jamais dans `data.json` ni dans le stockage du navigateur.

## `data.json`

Le fichier `data.json` à la racine sert de valeurs par défaut et de format de sauvegarde. Il est lu au démarrage lorsque aucune option n'est encore enregistrée, et peut être réimporté depuis l'application.

## Technique

- Application autonome : un seul fichier `index.html`, sans serveur ni dépendance réseau.
- Génération Word, PDF et ZIP entièrement dans le navigateur.
- Import de sources : Word, PDF texte, ODT, TXT, MD, HTML, JSON, CSV, TSV et ZIP.
- Aucune donnée d'élève n'est nécessaire au fonctionnement.

## Licence

Usage pédagogique. Les bibliothèques intégrées (JSZip, docx, pdf.js, jsPDF) conservent leurs licences respectives.
