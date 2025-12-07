FROM node:22-alpine

ENV API_URL='http://172.17.0.1:8000/'
ENV KEYCLOAK_URL="https://keycloak.wilma.w-hs.de/"
ENV KEYCLOAK_REALM="wilma"
ENV KEYCLOAK_CLIENT_ID="wilma-frontend"
ENV ENABLE_AUTH="1"

ENV RABBITMQ_URL="amqp://guest:guest@172.17.0.1:5672/"

WORKDIR /usr/src/app

# install dependencies
COPY package*.json ./
RUN npm install --force

# build
COPY . .
RUN npm run build

# start
EXPOSE 3000
CMD ["npm", "start"]