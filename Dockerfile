FROM nginx:alpine
COPY public/ /usr/share/nginx/html/
COPY src/ /usr/share/nginx/html/src/
COPY data/ /usr/share/nginx/html/data/
EXPOSE 80
