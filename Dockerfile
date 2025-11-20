FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY packages/app/package.json ./packages/app/
COPY packages/shared/package.json ./packages/shared/

RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]


