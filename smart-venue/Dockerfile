# Build Step
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Production Deployment Step
FROM node:18-alpine

WORKDIR /app
RUN npm install -g serve

COPY --from=builder /app/dist ./dist

# Cloud Run injects the PORT environment variable natively, defaulting to 8080
ENV PORT=8080
EXPOSE 8080

# Serve the static build on 8080
CMD serve -s dist -l ${PORT}
