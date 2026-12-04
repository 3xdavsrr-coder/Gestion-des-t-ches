# Présentation du projet et répartition des rôles

## Objectif du projet

Gestion des tâches est une application web en français qui permet d'ajouter des
tâches, de les marquer comme terminées, de filtrer la liste et de supprimer des
tâches. Les données sont conservées dans le navigateur avec `localStorage` ;
`data/tasks.json` fournit une liste de départ lorsqu'aucune donnée n'est encore
enregistrée.

Le projet utilise HTML et CSS pour l'interface, JavaScript pour le comportement
et la logique métier, Node.js pour lancer les tests, et Docker pour exécuter
l'application dans un conteneur.

## Répartition des rôles

Le lead identifié dans le README est OLABODE DAVID SAMUEL. Son rôle n'est pas
réattribué dans cette répartition.

### CAMARA ABOUBARCAR — Responsable des données et de la logique métier

- Maintenir le format et les exemples de tâches dans `data/tasks.json`.
- Développer et maintenir les opérations métier dans `src/tasks.js` :
  ajout, changement d'état, suppression, filtrage et comptage des tâches.
- Écrire et mettre à jour les tests de ces opérations dans `tests/tasks.test.js`.
- Vérifier les cas limites, notamment les titres vides et les listes sans tâche.
- Signaler les changements de format de données à ALLA avant leur intégration
  dans l'interface.

### ALLA MARC-VIVIEN — Responsable de l'interface et de l'intégration

- Maintenir la structure de l'écran dans `public/index.html` et sa présentation
  dans `public/style.css`.
- Relier les actions de l'interface aux fonctions de `src/tasks.js` dans
  `src/app.js` : affichage, saisie, filtres, compteur et sauvegarde locale.
- Vérifier manuellement les principaux parcours dans le navigateur.
- Maintenir, avec le lead, les éléments d'intégration et d'exécution comme
  `Dockerfile` et la configuration CI dans `.github/workflows/ci.yml`.
- Coordonner les changements d'interface avec CAMARA lorsque le comportement
  ou les données évoluent.

## Organisation du travail

1. Décrire le changement attendu et identifier les fichiers concernés avant de
   commencer.
2. Chaque responsable réalise sa partie dans une branche dédiée et ouvre une
   pull request pour revue.
3. Les changements de logique métier sont vérifiés avec `node --test`.
   Les changements d'interface sont aussi vérifiés dans le navigateur.
4. Avant la fusion, vérifier que les tests et la CI passent et que les deux
   parties restent compatibles.

Les rôles ci-dessus constituent une proposition de répartition fondée sur la
structure actuelle du projet ; les participants peuvent l'ajuster d'un commun
accord.
