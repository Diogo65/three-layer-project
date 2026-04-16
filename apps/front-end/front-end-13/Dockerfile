### Multi Stage Build ###

### Estágio 1 - Obter o source e gerar o build ###
FROM node:14.21.3 AS ng-builder
RUN mkdir -p /app
WORKDIR /app
COPY package.json /app
RUN npm install
COPY . /app
RUN $(npm bin)/ng build --prod

### Estágio 2 - Subir o source para o servidor NGINX com app angular ###
FROM nginx
COPY nginx.conf /etc/nginx/nginx.conf 
COPY --from=ng-builder /app/dist/front-end /usr/share/nginx/html

EXPOSE 91 