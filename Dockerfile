FROM node:20-slim

WORKDIR /app

# 1. Faqat package.json-ni nusxalaymiz
COPY package.json ./

# 2. PNPM lock fayli bo'lsa ham, Docker ichida npm orqali o'rnatamiz
# Bu hamma paketlarni (pino, uuid) node_modules ichiga yoyib tashlaydi
RUN npm install

# 3. Kodni nusxalash
COPY . .

# 4. Agar uuid yoki pino baribir topilmasa, ularni majburlab o'rnatamiz
RUN npm install pino uuid @types/uuid

# 5. Build
RUN npm run build

# 6. Ortiqcha narsalarni o'chirish (production uchun)
RUN npm prune --production

CMD ["node", "dist/main.js"]