# 1. Base image install karein
FROM node:20-alpine AS builder
WORKDIR /app

# 2. Dependencies copy aur install karein
COPY package.json package-lock.json ./
RUN npm ci

# 3. Source code copy karke build banayein
COPY . .
RUN npm run build

# 4. Production ke liye lightweight image taiyar karein
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]