FROM node:22-alpine

WORKDIR /server

COPY package*.json ./
RUN npm ci --omit=dev

COPY --chown=node:node . .

ENV NODE_ENV=production
EXPOSE 9000

CMD [ "node", "index.js" ]