# Image de base : serveur web nginx (léger)
FROM nginx:alpine

# Copie du site statique dans le dossier servi par nginx
COPY public/ /usr/share/nginx/html/
COPY src/ /usr/share/nginx/html/src/
COPY data/ /usr/share/nginx/html/data/

# Port utilisé dans le conteneur
EXPOSE 80
