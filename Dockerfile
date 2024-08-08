FROM node:22-alpine

ENV API_URL='http://host.docker.internal:8000/'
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