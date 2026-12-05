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

## Sauvegarde automatique sur GitHub

Dans **Paramètres → Sauvegarde automatique sur GitHub**, renseignez le compte, le dépôt, la branche et un jeton, puis activez la sauvegarde. Après chaque modification (paramètres, option, source, lot validé ou supprimé), pedahp réécrit `data.json` dans le dépôt, avec un envoi différé de quelques secondes pour regrouper les changements.

Pour créer le jeton : GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens. Limitez-le à un seul dépôt et accordez uniquement **Contents : Read and write**. Le jeton n'est jamais écrit dans `data.json` ; il reste en mémoire, sauf si vous cochez « Mémoriser le jeton sur cet appareil ».

Attention : ce dépôt est public, donc `data.json` est lisible par tout le monde. Pour garder les données privées, créez un second dépôt privé (par exemple `pedahp-data`) et indiquez-le dans les paramètres ; l'application publiée reste publique, vos données non.

## Copies datées et restauration

À chaque envoi, pedahp dépose aussi une copie datée dans `sauvegardes/data-AAAA-MM-JJ.json`, réécrite au fil de la journée. Depuis **Paramètres → Sauvegarde automatique sur GitHub**, la liste « Copies datées » permet de revenir à un état antérieur en un clic ; les données actuelles sont remplacées par celles de la copie choisie.

## Dupliquer une option

Dans **Paramètres → Options par classe**, le bouton « Dupliquer cette option » reprend le plan, la référence, la discipline, la durée et la prévision de l'option affichée, puis vide la classe. Indiquez la classe de destination et enregistrez : la nouvelle option est créée sans ressaisie.

## Contrôle avant génération

Avant d'appeler le service IA, pedahp vérifie la classe, l'option, la discipline, le format de l'année scolaire, le numéro de semaine, le point du programme et la source exclusive. Ce qui manque est signalé au-dessus du formulaire et la préparation ne démarre pas, ce qui évite un document incomplet.

## `data.json`

Le fichier `data.json` à la racine sert de valeurs par défaut et de format de sauvegarde. Il est lu au démarrage lorsque aucune option n'est encore enregistrée, et peut être réimporté depuis l'application.

## Technique

- Application autonome : un seul fichier `index.html`, sans serveur ni dépendance réseau.
- Génération Word, PDF et ZIP entièrement dans le navigateur.
- Import de sources : Word, PDF texte, ODT, TXT, MD, HTML, JSON, CSV, TSV et ZIP.
- Aucune donnée d'élève n'est nécessaire au fonctionnement.

## Licence

Usage pédagogique. Les bibliothèques intégrées (JSZip, docx, pdf.js, jsPDF) conservent leurs licences respectives.
