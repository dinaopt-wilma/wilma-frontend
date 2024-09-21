FROM node:22-alpine

ENV API_URL='http://host.docker.internal:8000/'
ENV NEXT_PUBLIC_KEYCLOAK_URL="http://host.docker.internal:8080/"
ENV NEXT_PUBLIC_KEYCLOAK_REALM="wilma"
ENV NEXT_PUBLIC_KEYCLOAK_CLIENT_ID="wilma-frontend"
ENV NEXT_PUBLIC_ENABLE_AUTH="0"

WORKDIR /usr/src/app

# install dependencies
COPY package*.json ./
RUN npm install

# build
COPY . .
RUN npm run build

# start
EXPOSE 3000
CMD ["npm", "start"]