FROM node:20-alpine

# Instala bibliotecas necessárias para o Prisma rodar no Alpine
RUN apk add --no-cache openssl

WORKDIR /usr/src/app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install

COPY . .

RUN npx prisma generate
RUN npm run build

EXPOSE 3000

# Usamos o caminho que confirmamos que funciona localmente
CMD ["node", "dist/src/main.js"]