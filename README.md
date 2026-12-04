# PRESENTATION DE PROJET : Gestion des tâches

Application web statique (HTML / CSS / JavaScript, sans base de données) permettant d'ajouter,
terminer, filtrer et supprimer des tâches. Les données sont conservées dans le navigateur (localStorage).

## PARTICIPANT

- OLABODE DAVID SAMUEL : LEAD
- CAMARA ABOUBARCAR : DATA
- ALLA MARC- VIVIEN

Voir [la présentation du projet et la répartition des rôles](docs/repartition-des-roles.md).

## Structure

public/ -> pages HTML et CSS
src/ -> code JavaScript
data/ -> données initiales (tasks.json)
tests/ -> tests automatisés
.github/workflows/ci.yml -> intégration continue
Dockerfile, .dockerignore -> conteneurisation

## Lancer avec Docker

```bash
docker build -t gestion-taches .
docker run -d -p 8080:80 --name taches gestion-taches
```

Ouvrir : http://localhost:8080

Arrêter : `docker stop taches && docker rm taches`

## Lancer sans Docker

```bash
python -m http.server 8000
```

Ouvrir : http://localhost:8000/public/

## Tests

```bash
node --test
```

## Règles de contribution

- Chaque contributeur fait au minimum 5 commits et 1 pull request.
- Chaque fichier porte son nom et celui de son auteur.
- La CI vérifie chaque fichier, lance les tests et construit l'image Docker.
- Le projet est déployé sur une machine de test via Docker.
