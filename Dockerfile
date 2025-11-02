# --- Estágio 1: Build ---
FROM node:22-alpine AS builder

WORKDIR /usr/src/app

# Copia apenas os package.json para cachear dependências
COPY package*.json ./

# Instala TODAS as dependências (incluindo devDependencies para o build)
RUN npm ci

# Copia o resto do código
COPY . .

# Roda o build
RUN npm run build

# --- Estágio 2: Produção ---
FROM node:22-alpine

WORKDIR /usr/src/app

# Copia o package.json de novo (necessário para o npm ci --omit=dev)
COPY package*.json ./

# Instala APENAS dependências de produção
RUN npm ci --omit=dev

# Copia os artefatos do build do estágio anterior
COPY --from=builder /usr/src/app/dist ./dist

# Expõe a porta (use a do .env se for diferente)
EXPOSE 3000

# Comando para rodar
CMD ["node", "dist/main"]